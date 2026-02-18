"""
FastAPI 应用配置模块
从环境变量读取 Supabase 连接信息和其他配置
"""
import os
from pydantic_settings import BaseSettings
from dotenv import load_dotenv

# NOTE: 加载 backend/.env 文件中的环境变量
load_dotenv(os.path.join(os.path.dirname(__file__), '..', '..', '.env'))


class Settings(BaseSettings):
    """应用全局配置"""
    SUPABASE_URL: str = ""
    SUPABASE_ANON_KEY: str = ""
    SUPABASE_SERVICE_ROLE_KEY: str = ""
    API_PREFIX: str = "/api/v1"
    DEBUG: bool = True

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
