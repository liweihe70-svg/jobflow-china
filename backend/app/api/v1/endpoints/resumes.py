"""
简历 API 端点
提供简历数据的获取和更新功能
简历包含工作经历、教育经历和技能标签等子模块
"""
import logging
from fastapi import APIRouter, HTTPException
from app.core.supabase_client import get_supabase
from app.schemas.resume import ResumeSchema, ResumeUpdate, WorkExperience, Education, Skill

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/resumes", tags=["resumes"])


@router.get("/{user_id}", response_model=ResumeSchema)
async def get_resume(user_id: str):
    """
    获取用户的完整简历数据
    通过多次查询分别获取简历主体、工作经历、教育经历和技能标签
    """
    try:
        supabase = get_supabase()

        # 获取简历主体
        resume_resp = supabase.table("resumes").select("*").eq(
            "user_id", user_id
        ).single().execute()

        resume = resume_resp.data
        if not resume:
            raise HTTPException(status_code=404, detail="简历不存在")

        resume_id = resume["id"]

        # 并行获取关联数据
        work_resp = supabase.table("work_experiences").select("*").eq(
            "resume_id", resume_id
        ).order("start_date", desc=True).execute()

        edu_resp = supabase.table("educations").select("*").eq(
            "resume_id", resume_id
        ).order("start_year", desc=True).execute()

        skill_resp = supabase.table("skills").select("*").eq(
            "resume_id", resume_id
        ).execute()

        return ResumeSchema(
            id=resume["id"],
            user_id=resume["user_id"],
            name=resume["name"],
            age=resume.get("age"),
            city=resume.get("city"),
            phone=resume.get("phone"),
            email=resume.get("email"),
            expected_position=resume.get("expected_position"),
            expected_city=resume.get("expected_city"),
            expected_salary=resume.get("expected_salary"),
            job_status=resume.get("job_status"),
            completion=resume.get("completion", 0),
            work_experiences=[
                WorkExperience(
                    id=w["id"],
                    position=w["position"],
                    company=w["company"],
                    start_date=w["start_date"],
                    end_date=w["end_date"],
                    descriptions=w.get("descriptions", []),
                )
                for w in work_resp.data
            ],
            educations=[
                Education(
                    id=e["id"],
                    school=e["school"],
                    major=e["major"],
                    degree=e["degree"],
                    start_year=e["start_year"],
                    end_year=e["end_year"],
                )
                for e in edu_resp.data
            ],
            skills=[
                Skill(
                    id=s["id"],
                    name=s["name"],
                    is_primary=s.get("is_primary", False),
                )
                for s in skill_resp.data
            ],
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to fetch resume for user {user_id}: {e}")
        raise HTTPException(status_code=500, detail="获取简历数据失败")


@router.put("/{user_id}", response_model=dict)
async def update_resume(user_id: str, body: ResumeUpdate):
    """
    更新简历基本信息
    只更新非 None 的字段
    """
    try:
        supabase = get_supabase()
        update_data = body.model_dump(exclude_none=True)

        if not update_data:
            raise HTTPException(status_code=400, detail="没有需要更新的字段")

        response = supabase.table("resumes").update(update_data).eq(
            "user_id", user_id
        ).execute()

        if not response.data:
            raise HTTPException(status_code=404, detail="简历不存在")

        return {"message": "更新成功"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to update resume for user {user_id}: {e}")
        raise HTTPException(status_code=500, detail="更新简历失败")
