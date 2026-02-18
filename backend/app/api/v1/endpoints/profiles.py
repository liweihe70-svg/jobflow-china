"""
用户信息 API 端点
提供用户信息的查询和更新功能
"""
import logging
from fastapi import APIRouter, HTTPException
from app.core.supabase_client import get_supabase
from app.schemas.profile import ProfileSchema, ProfileUpdate

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/profiles", tags=["profiles"])


@router.get("/{user_id}", response_model=ProfileSchema)
async def get_profile(user_id: str):
    """
    获取用户信息
    """
    try:
        supabase = get_supabase()
        response = supabase.table("profiles").select("*").eq(
            "id", user_id
        ).single().execute()

        item = response.data
        if not item:
            raise HTTPException(status_code=404, detail="用户不存在")

        return ProfileSchema(
            id=item["id"],
            name=item["name"],
            avatar_url=item.get("avatar_url"),
            title=item.get("title"),
            experience_years=item.get("experience_years", 0),
            status_text=item.get("status_text"),
            stats_applied=item.get("stats_applied", 0),
            stats_interview=item.get("stats_interview", 0),
            stats_saved=item.get("stats_saved", 0),
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to fetch profile {user_id}: {e}")
        raise HTTPException(status_code=500, detail="获取用户信息失败")


@router.patch("/{user_id}", response_model=dict)
async def update_profile(user_id: str, body: ProfileUpdate):
    """
    更新用户信息
    只更新非 None 的字段
    """
    try:
        supabase = get_supabase()
        update_data = body.model_dump(exclude_none=True)

        if not update_data:
            raise HTTPException(status_code=400, detail="没有需要更新的字段")

        response = supabase.table("profiles").update(update_data).eq(
            "id", user_id
        ).execute()

        if not response.data:
            raise HTTPException(status_code=404, detail="用户不存在")

        return {"message": "更新成功"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to update profile {user_id}: {e}")
        raise HTTPException(status_code=500, detail="更新用户信息失败")
