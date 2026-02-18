"""
消息 API 端点
提供消息列表查询功能
"""
import logging
from fastapi import APIRouter, HTTPException, Query
from app.core.supabase_client import get_supabase
from app.schemas.message import MessageListItem

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/messages", tags=["messages"])


@router.get("", response_model=list[MessageListItem])
async def get_messages(
    user_id: str = Query("default-user", description="用户 ID"),
):
    """
    获取用户的消息列表
    按时间倒序排列
    """
    try:
        supabase = get_supabase()
        response = supabase.table("messages").select("*").eq(
            "user_id", user_id
        ).order("sent_at", desc=True).execute()

        return [
            MessageListItem(
                id=item["id"],
                sender_name=item["sender_name"],
                sender_avatar=item.get("sender_avatar"),
                sender_initials=item.get("sender_initials"),
                sender_color=item.get("sender_color"),
                company=item["company"],
                role=item["role"],
                preview=item["preview"],
                time=item["time_display"],
                unread=item.get("unread", False),
                online=item.get("online", False),
            )
            for item in response.data
        ]
    except Exception as e:
        logger.error(f"Failed to fetch messages: {e}")
        raise HTTPException(status_code=500, detail="获取消息列表失败")
