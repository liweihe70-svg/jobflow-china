"""
简历相关 Pydantic 数据模型
简历由多个子模块组成：基本信息、求职意向、工作经历、教育经历、技能标签
"""
from pydantic import BaseModel


class WorkExperience(BaseModel):
    """工作经历"""
    id: str | None = None
    position: str
    company: str
    start_date: str
    end_date: str
    descriptions: list[str] = []


class Education(BaseModel):
    """教育经历"""
    id: str | None = None
    school: str
    major: str
    degree: str
    start_year: str
    end_year: str


class Skill(BaseModel):
    """技能标签"""
    id: str | None = None
    name: str
    is_primary: bool = False


class ResumeSchema(BaseModel):
    """完整简历数据"""
    id: str
    user_id: str
    name: str
    age: int | None = None
    city: str | None = None
    phone: str | None = None
    email: str | None = None
    expected_position: str | None = None
    expected_city: str | None = None
    expected_salary: str | None = None
    job_status: str | None = None
    completion: int = 0
    work_experiences: list[WorkExperience] = []
    educations: list[Education] = []
    skills: list[Skill] = []


class ResumeUpdate(BaseModel):
    """更新简历请求体"""
    name: str | None = None
    age: int | None = None
    city: str | None = None
    phone: str | None = None
    email: str | None = None
    expected_position: str | None = None
    expected_city: str | None = None
    expected_salary: str | None = None
    job_status: str | None = None
