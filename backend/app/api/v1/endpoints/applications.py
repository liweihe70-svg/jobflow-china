"""
投递记录 API 端点
提供投递记录的增删改查功能
"""
import logging
from fastapi import APIRouter, HTTPException, Query
from app.core.supabase_client import get_supabase
from app.schemas.application import ApplicationListItem, ApplicationCreate, ApplicationUpdate

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/applications", tags=["applications"])


@router.get("", response_model=list[ApplicationListItem])
async def get_applications(
    user_id: str = Query("default-user", description="用户 ID"),
    status_type: str | None = Query(None, description="按状态类型筛选"),
):
    """
    获取用户的投递记录列表
    通过 join 查询关联的职位信息
    """
    try:
        supabase = get_supabase()
        query = supabase.table("applications").select(
            "*, jobs(title, company, logo, logo_color, salary, location)"
        ).eq("user_id", user_id).order("applied_at", desc=True)

        if status_type:
            query = query.eq("status_type", status_type)

        response = query.execute()

        return [
            ApplicationListItem(
                id=item["id"],
                job_title=item["jobs"]["title"],
                company=item["jobs"]["company"],
                logo=item["jobs"]["logo"],
                logo_color=item["jobs"]["logo_color"],
                salary=item["jobs"]["salary"],
                status=item["status"],
                status_type=item["status_type"],
                location=item["jobs"]["location"],
                applied_at=item["applied_at"],
            )
            for item in response.data
        ]
    except Exception as e:
        logger.error(f"Failed to fetch applications: {e}")
        raise HTTPException(status_code=500, detail="获取投递记录失败")


@router.post("", response_model=dict)
async def create_application(body: ApplicationCreate):
    """
    创建新的投递记录
    默认状态为「已投递」
    """
    try:
        supabase = get_supabase()

        # NOTE: 检查是否已经投递过同一职位，避免重复投递
        existing = supabase.table("applications").select("id").eq(
            "user_id", body.user_id
        ).eq("job_id", body.job_id).execute()

        if existing.data:
            raise HTTPException(status_code=400, detail="你已经投递过该职位")

        response = supabase.table("applications").insert({
            "user_id": body.user_id,
            "job_id": body.job_id,
            "status": "已投递",
            "status_type": "sent",
        }).execute()

        return {"id": response.data[0]["id"], "message": "投递成功"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to create application: {e}")
        raise HTTPException(status_code=500, detail="投递失败")


@router.patch("/{application_id}", response_model=dict)
async def update_application(application_id: str, body: ApplicationUpdate):
    """
    更新投递状态
    """
    try:
        supabase = get_supabase()
        response = supabase.table("applications").update({
            "status": body.status,
            "status_type": body.status_type,
        }).eq("id", application_id).execute()

        if not response.data:
            raise HTTPException(status_code=404, detail="投递记录不存在")

        return {"message": "更新成功"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to update application {application_id}: {e}")
        raise HTTPException(status_code=500, detail="更新投递记录失败")
