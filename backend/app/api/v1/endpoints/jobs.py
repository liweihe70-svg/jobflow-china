"""
职位 API 端点
提供职位列表和详情查询功能
"""
import logging
from fastapi import APIRouter, Query, HTTPException
from app.core.supabase_client import get_supabase
from app.schemas.job import JobListItem, JobDetailSchema

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/jobs", tags=["jobs"])


@router.get("", response_model=list[JobListItem])
async def get_jobs(
    search: str | None = Query(None, description="搜索关键词"),
    tag: str | None = Query(None, description="标签筛选"),
):
    """
    获取职位列表
    支持按关键词搜索和标签筛选
    """
    try:
        supabase = get_supabase()
        query = supabase.table("jobs").select("*")

        if search:
            # NOTE: 使用 ilike 进行模糊搜索，匹配职位名称或公司名
            query = query.or_(f"title.ilike.%{search}%,company.ilike.%{search}%")

        if tag:
            query = query.contains("tags", [tag])

        response = query.execute()

        return [
            JobListItem(
                id=item["id"],
                title=item["title"],
                company=item["company"],
                logo=item["logo"],
                logo_color=item["logo_color"],
                salary=item["salary"],
                location=item["location"],
                tags=item.get("tags", []),
            )
            for item in response.data
        ]
    except Exception as e:
        logger.error(f"Failed to fetch jobs: {e}")
        raise HTTPException(status_code=500, detail="获取职位列表失败")


@router.get("/{job_id}", response_model=JobDetailSchema)
async def get_job_detail(job_id: str):
    """
    获取职位详情
    """
    try:
        supabase = get_supabase()
        response = supabase.table("jobs").select("*").eq("id", job_id).single().execute()

        item = response.data
        if not item:
            raise HTTPException(status_code=404, detail="职位不存在")

        return JobDetailSchema(
            id=item["id"],
            title=item["title"],
            company=item["company"],
            logo=item["logo"],
            logo_color=item["logo_color"],
            salary=item["salary"],
            location=item["location"],
            tags=item.get("tags", []),
            description=item.get("description"),
            requirements=item.get("requirements", []),
            company_size=item.get("company_size"),
            industry=item.get("industry"),
            benefits=item.get("benefits", []),
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to fetch job detail {job_id}: {e}")
        raise HTTPException(status_code=500, detail="获取职位详情失败")
