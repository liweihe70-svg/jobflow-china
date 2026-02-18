/**
 * 消息相关 API 服务
 */
import { apiClient } from '@/src/lib/api-client';

export interface Message {
    id: string;
    name: string;
    avatar?: string;
    initials?: string;
    color?: string;
    company: string;
    role: string;
    preview: string;
    time: string;
    unread: boolean;
    online: boolean;
}

/** 原始 API 返回格式 */
interface MessageRaw {
    id: string;
    sender_name: string;
    sender_avatar?: string;
    sender_initials?: string;
    sender_color?: string;
    company: string;
    role: string;
    preview: string;
    time: string;
    unread: boolean;
    online: boolean;
}

function mapMessage(raw: MessageRaw): Message {
    return {
        id: raw.id,
        name: raw.sender_name,
        avatar: raw.sender_avatar || undefined,
        initials: raw.sender_initials || undefined,
        color: raw.sender_color || undefined,
        company: raw.company,
        role: raw.role,
        preview: raw.preview,
        time: raw.time,
        unread: raw.unread,
        online: raw.online,
    };
}

export const messageService = {
    /**
     * 获取消息列表
     */
    async getMessages(): Promise<Message[]> {
        const data = await apiClient.get<MessageRaw[]>('/messages');
        return data.map(mapMessage);
    },
};
