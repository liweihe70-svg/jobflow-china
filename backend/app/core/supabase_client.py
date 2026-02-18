"""
Supabase REST API 客户端（基于 httpx）

NOTE: 直接调用 Supabase PostgREST API，避免依赖 supabase-py SDK
supabase-py 的新版本引入了需要 C++ 编译的依赖（pyiceberg/pyroaring），
在缺少 Visual C++ Build Tools 的 Windows 环境下无法安装。
httpx 是纯 Python 包，零编译依赖。
"""
import logging
from typing import Any, Optional

import httpx

from app.core.config import settings

logger = logging.getLogger(__name__)


class SupabaseClient:
    """
    Supabase PostgREST API 客户端封装
    提供 table() 方法链式调用，模拟 supabase-py 的使用方式
    """

    def __init__(self) -> None:
        self._base_url = f"{settings.SUPABASE_URL}/rest/v1"
        self._headers = {
            "apikey": settings.SUPABASE_SERVICE_ROLE_KEY,
            "Authorization": f"Bearer {settings.SUPABASE_SERVICE_ROLE_KEY}",
            "Content-Type": "application/json",
            "Prefer": "return=representation",
        }
        self._client = httpx.Client(
            base_url=self._base_url,
            headers=self._headers,
            timeout=30.0,
        )

    def table(self, table_name: str) -> "QueryBuilder":
        """获取指定表的查询构建器"""
        return QueryBuilder(self._client, table_name)


class QueryBuilder:
    """
    查询构建器，模拟 supabase-py 的链式调用风格
    支持 select / insert / update / delete / eq / neq / order / limit 等操作
    """

    def __init__(self, client: httpx.Client, table_name: str) -> None:
        self._client = client
        self._table = table_name
        self._params: dict[str, str] = {}
        self._method = "GET"
        self._body: Optional[Any] = None
        self._single = False
        self._count: Optional[str] = None

    def select(self, columns: str = "*") -> "QueryBuilder":
        """SELECT 查询"""
        self._method = "GET"
        self._params["select"] = columns
        return self

    def insert(self, data: dict | list) -> "QueryBuilder":
        """INSERT 数据"""
        self._method = "POST"
        self._body = data
        return self

    def update(self, data: dict) -> "QueryBuilder":
        """UPDATE 数据"""
        self._method = "PATCH"
        self._body = data
        return self

    def delete(self) -> "QueryBuilder":
        """DELETE 数据"""
        self._method = "DELETE"
        return self

    def eq(self, column: str, value: Any) -> "QueryBuilder":
        """等值过滤"""
        self._params[column] = f"eq.{value}"
        return self

    def neq(self, column: str, value: Any) -> "QueryBuilder":
        """不等值过滤"""
        self._params[column] = f"neq.{value}"
        return self

    def ilike(self, column: str, pattern: str) -> "QueryBuilder":
        """模糊匹配（不区分大小写）"""
        self._params[column] = f"ilike.{pattern}"
        return self

    def contains(self, column: str, value: list) -> "QueryBuilder":
        """数组包含过滤"""
        formatted = "{" + ",".join(str(v) for v in value) + "}"
        self._params[column] = f"cs.{formatted}"
        return self

    def or_(self, filters: str) -> "QueryBuilder":
        """
        OR 组合过滤条件
        格式示例: "title.ilike.%keyword%,company.ilike.%keyword%"
        """
        self._params["or"] = f"({filters})"
        return self

    def order(self, column: str, *, desc: bool = False) -> "QueryBuilder":
        """排序"""
        direction = "desc" if desc else "asc"
        self._params["order"] = f"{column}.{direction}"
        return self

    def limit(self, count: int) -> "QueryBuilder":
        """限制返回数量"""
        self._params["limit"] = str(count)
        return self

    def single(self) -> "QueryBuilder":
        """预期返回单条记录"""
        self._single = True
        # 告诉 PostgREST 返回单个对象而非数组
        return self

    def execute(self) -> "QueryResponse":
        """执行查询并返回结果"""
        headers: dict[str, str] = {}

        if self._single:
            headers["Accept"] = "application/vnd.pgrst.object+json"

        try:
            if self._method == "GET":
                response = self._client.get(
                    f"/{self._table}",
                    params=self._params,
                    headers=headers,
                )
            elif self._method == "POST":
                response = self._client.post(
                    f"/{self._table}",
                    json=self._body,
                    params=self._params,
                    headers=headers,
                )
            elif self._method == "PATCH":
                response = self._client.patch(
                    f"/{self._table}",
                    json=self._body,
                    params=self._params,
                    headers=headers,
                )
            elif self._method == "DELETE":
                response = self._client.delete(
                    f"/{self._table}",
                    params=self._params,
                    headers=headers,
                )
            else:
                raise ValueError(f"Unsupported method: {self._method}")

            response.raise_for_status()
            data = response.json() if response.content else []
            return QueryResponse(data=data)

        except httpx.HTTPStatusError as e:
            logger.error(
                "Supabase API error: %s %s -> %d: %s",
                self._method,
                self._table,
                e.response.status_code,
                e.response.text,
            )
            raise
        except httpx.RequestError as e:
            logger.error("Supabase request failed: %s", str(e))
            raise


class QueryResponse:
    """查询结果封装，兼容 supabase-py 的 .data 访问方式"""

    def __init__(self, data: Any) -> None:
        self.data = data


# 全局单例
_client: Optional[SupabaseClient] = None


def get_supabase() -> SupabaseClient:
    """
    获取 Supabase 客户端单例
    """
    global _client
    if _client is None:
        _client = SupabaseClient()
    return _client
