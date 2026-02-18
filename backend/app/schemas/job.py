"""
职位相关 Pydantic 数据模型
用于请求/响应的数据校验和序列化
"""
from pydantic import BaseModel


class JobBase(BaseModel):
    """职位基础信息"""
    title: str
    company: str
    logo: str
    logo_color: str
    salary: str
    location: str
    tags: list[str] = []


class JobListItem(JobBase):
    """职位列表项"""
    id: str


class JobDetailSchema(JobBase):
    """职位详情"""
    id: str
    description: str | None = None
    requirements: list[str] = []
    company_size: str | None = None
    industry: str | None = None
    benefits: list[str] = []


class JobCreate(JobBase):
    """创建职位请求体"""
    description: str | None = None
    requirements: list[str] = []
    company_size: str | None = None
    industry: str | None = None
    benefits: list[str] = []
