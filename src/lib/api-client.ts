/**
 * API 请求客户端
 * 统一封装 fetch 请求，提供 baseURL 配置、错误处理和类型安全
 */

const BASE_URL = '/api/v1';

/**
 * 统一的 API 错误类型
 */
class ApiError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);
        this.status = status;
        this.name = 'ApiError';
    }
}

/**
 * 发送通用请求并处理错误
 * @param endpoint API 端点路径
 * @param options fetch 选项
 * @returns 解析后的 JSON 数据
 */
async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${BASE_URL}${endpoint}`;

    const config: RequestInit = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    };

    const response = await fetch(url, config);

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new ApiError(
            errorData.detail || `请求失败: ${response.status}`,
            response.status
        );
    }

    return response.json();
}

/**
 * API 客户端，提供 RESTful 方法
 */
export const apiClient = {
    get<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
        const searchParams = params ? `?${new URLSearchParams(params).toString()}` : '';
        return request<T>(`${endpoint}${searchParams}`);
    },

    post<T>(endpoint: string, data?: unknown): Promise<T> {
        return request<T>(endpoint, {
            method: 'POST',
            body: data ? JSON.stringify(data) : undefined,
        });
    },

    put<T>(endpoint: string, data?: unknown): Promise<T> {
        return request<T>(endpoint, {
            method: 'PUT',
            body: data ? JSON.stringify(data) : undefined,
        });
    },

    patch<T>(endpoint: string, data?: unknown): Promise<T> {
        return request<T>(endpoint, {
            method: 'PATCH',
            body: data ? JSON.stringify(data) : undefined,
        });
    },

    delete<T>(endpoint: string): Promise<T> {
        return request<T>(endpoint, {
            method: 'DELETE',
        });
    },
};
