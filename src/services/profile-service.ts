/**
 * 用户信息相关 API 服务
 */
import { apiClient } from '@/src/lib/api-client';

export interface Profile {
    id: string;
    name: string;
    avatarUrl?: string;
    title?: string;
    experienceYears: number;
    statusText?: string;
    statsApplied: number;
    statsInterview: number;
    statsSaved: number;
}

/** 原始 API 返回格式 */
interface ProfileRaw {
    id: string;
    name: string;
    avatar_url?: string;
    title?: string;
    experience_years: number;
    status_text?: string;
    stats_applied: number;
    stats_interview: number;
    stats_saved: number;
}

function mapProfile(raw: ProfileRaw): Profile {
    return {
        id: raw.id,
        name: raw.name,
        avatarUrl: raw.avatar_url,
        title: raw.title,
        experienceYears: raw.experience_years,
        statusText: raw.status_text,
        statsApplied: raw.stats_applied,
        statsInterview: raw.stats_interview,
        statsSaved: raw.stats_saved,
    };
}

export const profileService = {
    /**
     * 获取用户信息
     */
    async getProfile(userId: string = 'default-user'): Promise<Profile> {
        const data = await apiClient.get<ProfileRaw>(`/profiles/${userId}`);
        return mapProfile(data);
    },

    /**
     * 更新用户信息
     */
    async updateProfile(
        userId: string,
        updates: Partial<Pick<Profile, 'name' | 'title' | 'experienceYears' | 'statusText'>>
    ): Promise<{ message: string }> {
        return apiClient.patch(`/profiles/${userId}`, {
            name: updates.name,
            title: updates.title,
            experience_years: updates.experienceYears,
            status_text: updates.statusText,
        });
    },
};
