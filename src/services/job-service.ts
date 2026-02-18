/**
 * 职位相关 API 服务
 */
import { apiClient } from '@/src/lib/api-client';

export interface Job {
    id: string;
    title: string;
    company: string;
    logo: string;
    logoColor: string;
    salary: string;
    location: string;
    tags: string[];
}

export interface JobDetail extends Job {
    description?: string;
    requirements: string[];
    companySize?: string;
    industry?: string;
    benefits: string[];
}

/** 原始 API 返回的字段格式（snake_case） */
interface JobRaw {
    id: string;
    title: string;
    company: string;
    logo: string;
    logo_color: string;
    salary: string;
    location: string;
    tags: string[];
    description?: string;
    requirements?: string[];
    company_size?: string;
    industry?: string;
    benefits?: string[];
}

/**
 * NOTE: 将后端 snake_case 字段映射为前端 camelCase
 */
function mapJob(raw: JobRaw): Job {
    return {
        id: raw.id,
        title: raw.title,
        company: raw.company,
        logo: raw.logo,
        logoColor: raw.logo_color,
        salary: raw.salary,
        location: raw.location,
        tags: raw.tags || [],
    };
}

function mapJobDetail(raw: JobRaw): JobDetail {
    return {
        ...mapJob(raw),
        description: raw.description,
        requirements: raw.requirements || [],
        companySize: raw.company_size,
        industry: raw.industry,
        benefits: raw.benefits || [],
    };
}

interface GetJobsParams {
    search?: string;
    tag?: string;
}

export const jobService = {
    /**
     * 获取职位列表
     */
    async getJobs(params?: GetJobsParams): Promise<Job[]> {
        const queryParams: Record<string, string> = {};
        if (params?.search) queryParams.search = params.search;
        if (params?.tag) queryParams.tag = params.tag;

        const data = await apiClient.get<JobRaw[]>('/jobs', queryParams);
        return data.map(mapJob);
    },

    /**
     * 获取职位详情
     */
    async getJobDetail(id: string): Promise<JobDetail> {
        const data = await apiClient.get<JobRaw>(`/jobs/${id}`);
        return mapJobDetail(data);
    },
};
