"""
投递记录相关 Pydantic 数据模型
"""
from pydantic import BaseModel
from datetime import datetime


class ApplicationBase(BaseModel):
    """投递记录基础信息"""
    job_id: str
    user_id: str = "default-user"


class ApplicationListItem(BaseModel):
    """投递记录列表项 — 包含关联的职位信息"""
    id: str
    job_title: str
    company: str
    logo: str
    logo_color: str
    salary: str
    status: str
    status_type: str
    location: str
    applied_at: str


class ApplicationCreate(BaseModel):
    """创建投递请求体"""
    job_id: str
    user_id: str = "default-user"


class ApplicationUpdate(BaseModel):
    """更新投递状态请求体"""
    status: str
    status_type: str
