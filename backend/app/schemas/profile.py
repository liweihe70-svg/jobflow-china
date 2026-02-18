"""
用户信息相关 Pydantic 数据模型
"""
from pydantic import BaseModel


class ProfileSchema(BaseModel):
    """用户信息"""
    id: str
    name: str
    avatar_url: str | None = None
    title: str | None = None
    experience_years: int = 0
    status_text: str | None = None
    stats_applied: int = 0
    stats_interview: int = 0
    stats_saved: int = 0


class ProfileUpdate(BaseModel):
    """更新用户信息请求体"""
    name: str | None = None
    title: str | None = None
    experience_years: int | None = None
    status_text: str | None = None
