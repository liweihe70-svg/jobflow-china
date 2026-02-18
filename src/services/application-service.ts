/**
 * 投递记录相关 API 服务
 */
import { apiClient } from '@/src/lib/api-client';

export interface Application {
    id: string;
    jobTitle: string;
    company: string;
    logo: string;
    logoColor: string;
    salary: string;
    status: string;
    statusType: string;
    location: string;
    appliedAt: string;
}

/** 原始 API 返回格式 */
interface ApplicationRaw {
    id: string;
    job_title: string;
    company: string;
    logo: string;
    logo_color: string;
    salary: string;
    status: string;
    status_type: string;
    location: string;
    applied_at: string;
}

function mapApplication(raw: ApplicationRaw): Application {
    return {
        id: raw.id,
        jobTitle: raw.job_title,
        company: raw.company,
        logo: raw.logo,
        logoColor: raw.logo_color,
        salary: raw.salary,
        status: raw.status,
        statusType: raw.status_type,
        location: raw.location,
        appliedAt: raw.applied_at,
    };
}

export const applicationService = {
    /**
     * 获取投递记录列表
     */
    async getApplications(statusType?: string): Promise<Application[]> {
        const params: Record<string, string> = {};
        if (statusType) params.status_type = statusType;

        const data = await apiClient.get<ApplicationRaw[]>('/applications', params);
        return data.map(mapApplication);
    },

    /**
     * 创建投递
     */
    async createApplication(jobId: string): Promise<{ id: string; message: string }> {
        return apiClient.post('/applications', { job_id: jobId });
    },

    /**
     * 更新投递状态
     */
    async updateApplication(
        id: string,
        status: string,
        statusType: string
    ): Promise<{ message: string }> {
        return apiClient.patch(`/applications/${id}`, { status, status_type: statusType });
    },
};
