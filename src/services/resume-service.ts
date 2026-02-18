/**
 * 简历相关 API 服务
 */
import { apiClient } from '@/src/lib/api-client';

export interface WorkExperience {
    id?: string;
    position: string;
    company: string;
    startDate: string;
    endDate: string;
    descriptions: string[];
}

export interface Education {
    id?: string;
    school: string;
    major: string;
    degree: string;
    startYear: string;
    endYear: string;
}

export interface SkillItem {
    id?: string;
    name: string;
    isPrimary: boolean;
}

export interface Resume {
    id: string;
    userId: string;
    name: string;
    age?: number;
    city?: string;
    phone?: string;
    email?: string;
    expectedPosition?: string;
    expectedCity?: string;
    expectedSalary?: string;
    jobStatus?: string;
    completion: number;
    workExperiences: WorkExperience[];
    educations: Education[];
    skills: SkillItem[];
}

/** 原始 API 返回格式 */
interface ResumeRaw {
    id: string;
    user_id: string;
    name: string;
    age?: number;
    city?: string;
    phone?: string;
    email?: string;
    expected_position?: string;
    expected_city?: string;
    expected_salary?: string;
    job_status?: string;
    completion: number;
    work_experiences: Array<{
        id?: string;
        position: string;
        company: string;
        start_date: string;
        end_date: string;
        descriptions: string[];
    }>;
    educations: Array<{
        id?: string;
        school: string;
        major: string;
        degree: string;
        start_year: string;
        end_year: string;
    }>;
    skills: Array<{
        id?: string;
        name: string;
        is_primary: boolean;
    }>;
}

function mapResume(raw: ResumeRaw): Resume {
    return {
        id: raw.id,
        userId: raw.user_id,
        name: raw.name,
        age: raw.age,
        city: raw.city,
        phone: raw.phone,
        email: raw.email,
        expectedPosition: raw.expected_position,
        expectedCity: raw.expected_city,
        expectedSalary: raw.expected_salary,
        jobStatus: raw.job_status,
        completion: raw.completion,
        workExperiences: raw.work_experiences.map(w => ({
            id: w.id,
            position: w.position,
            company: w.company,
            startDate: w.start_date,
            endDate: w.end_date,
            descriptions: w.descriptions,
        })),
        educations: raw.educations.map(e => ({
            id: e.id,
            school: e.school,
            major: e.major,
            degree: e.degree,
            startYear: e.start_year,
            endYear: e.end_year,
        })),
        skills: raw.skills.map(s => ({
            id: s.id,
            name: s.name,
            isPrimary: s.is_primary,
        })),
    };
}

export const resumeService = {
    /**
     * 获取用户简历
     */
    async getResume(userId: string = 'default-user'): Promise<Resume> {
        const data = await apiClient.get<ResumeRaw>(`/resumes/${userId}`);
        return mapResume(data);
    },

    /**
     * 更新简历基本信息
     */
    async updateResume(
        userId: string,
        updates: Partial<Pick<Resume, 'name' | 'age' | 'city' | 'phone' | 'email' | 'expectedPosition' | 'expectedCity' | 'expectedSalary' | 'jobStatus'>>
    ): Promise<{ message: string }> {
        return apiClient.put(`/resumes/${userId}`, {
            name: updates.name,
            age: updates.age,
            city: updates.city,
            phone: updates.phone,
            email: updates.email,
            expected_position: updates.expectedPosition,
            expected_city: updates.expectedCity,
            expected_salary: updates.expectedSalary,
            job_status: updates.jobStatus,
        });
    },
};
