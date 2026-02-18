"""
消息相关 Pydantic 数据模型
"""
from pydantic import BaseModel


class MessageListItem(BaseModel):
    """消息列表项"""
    id: str
    sender_name: str
    sender_avatar: str | None = None
    sender_initials: str | None = None
    sender_color: str | None = None
    company: str
    role: str
    preview: str
    time: str
    unread: bool = False
    online: bool = False
