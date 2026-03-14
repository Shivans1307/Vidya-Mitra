from __future__ import annotations

from datetime import datetime, timezone
from typing import Iterable
from uuid import uuid4

from app.models.schemas import (
    CareerPlanResponse,
    InterviewFeedbackResponse,
    InterviewQuestion,
    LearningRecommendation,
    ResumeAnalysisResponse,
    ResumePlanMilestone,
    ResumePlanResponse,
    RoadmapMilestone,
    SkillGap,
)


ROLE_SKILLS = {
    "data scientist": ["python", "machine learning", "statistics", "sql", "data visualization", "cloud fundamentals"],
    "software engineer": ["python", "javascript", "system design", "git", "apis", "cloud fundamentals"],
    "product manager": ["roadmapping", "analytics", "stakeholder communication", "prioritization", "experimentation"],
    "business analyst": ["excel", "sql", "data visualization", "storytelling", "requirements gathering"],
}

COURSE_LIBRARY = {
    "data visualization": ("Data Visualization for Decision Making", "VidyaMitra Academy", "4 weeks", "Intermediate"),
    "cloud fundamentals": ("Cloud Foundations Bootcamp", "VidyaMitra Academy", "6 weeks", "Beginner"),
    "machine learning": ("Applied Machine Learning", "Open Academy", "8 weeks", "Intermediate"),
    "statistics": ("Statistics for Analytics", "SkillForge Institute", "5 weeks", "Intermediate"),
    "system design": ("System Design Essentials", "ScaleLab", "6 weeks", "Advanced"),
    "stakeholder communication": ("Executive Communication for Product Teams", "CareerEdge Institute", "3 weeks", "Intermediate"),
}


def extract_skills(text: str) -> list[str]:
    normalized = text.lower()
    found = set()
    for skills in ROLE_SKILLS.values():
        for skill in skills:
            if skill in normalized:
                found.add(skill)
    for keyword in ["react", "fastapi", "node", "leadership", "problem solving", "excel", "power bi", "tableau", "aws"]:
        if keyword in normalized:
            found.add(keyword)
    return sorted(found)


def recommend_roles(skills: Iterable[str]) -> list[str]:
    skill_set = set(skills)
    scored = []
    for role, role_skills in ROLE_SKILLS.items():
        overlap = len(skill_set.intersection(role_skills))
        scored.append((overlap, role.title()))
    return [role for score, role in sorted(scored, reverse=True) if score > 0][:3] or ["Career Explorer"]


def analyze_resume(filename: str, text: str, career_goal: str) -> ResumeAnalysisResponse:
    extracted_skills = extract_skills(text)
    target_key = career_goal.lower()
    target_skills = ROLE_SKILLS.get(target_key, ROLE_SKILLS["data scientist"])
    missing = [skill for skill in target_skills if skill not in extracted_skills]
    strengths = extracted_skills[:5] or ["strong motivation", "professional intent"]
    score = max(48, min(96, 62 + len(extracted_skills) * 4 - len(missing) * 3))
    skill_gaps = [
        SkillGap(
            skill=skill.title(),
            status="Gap detected",
            recommendation=f"Build practical evidence for {skill} with projects and targeted coursework.",
        )
        for skill in missing[:4]
    ]
    recommendations = []
    for skill in missing[:4]:
        title, provider, duration, level = COURSE_LIBRARY.get(
            skill, ("Role Readiness Sprint", "VidyaMitra Academy", "4 weeks", "Intermediate")
        )
        recommendations.append(
            LearningRecommendation(
                title=title,
                provider=provider,
                duration=duration,
                reason=f"Recommended to close the {skill} gap and strengthen readiness for {career_goal}.",
                level=level,
            )
        )
    summary = (
        f"Your resume aligns with {career_goal} fundamentals but needs stronger proof in "
        f"{', '.join(missing[:3]) if missing else 'advanced delivery and impact storytelling'}."
    )
    return ResumeAnalysisResponse(
        id=str(uuid4()),
        filename=filename,
        score=score,
        summary=summary,
        strengths=[item.title() for item in strengths],
        skill_gaps=skill_gaps,
        matched_roles=recommend_roles(extracted_skills),
        recommendations=recommendations,
        extracted_skills=[skill.title() for skill in extracted_skills],
        uploaded_at=datetime.now(timezone.utc),
    )


def build_resume_plan(
    resume: ResumeAnalysisResponse,
    target_role: str,
    experience_level: str,
) -> ResumePlanResponse:
    extracted_skills = [skill.lower() for skill in resume.extracted_skills]
    strengths = resume.strengths[:3]
    top_gaps = resume.skill_gaps[:3]
    role_skills = ROLE_SKILLS.get(target_role.lower(), ROLE_SKILLS["data scientist"])
    missing_role_skills = [skill.title() for skill in role_skills if skill.title() not in resume.extracted_skills][:3]

    quick_wins = [
        f"Rewrite the headline to position yourself for {target_role}.",
        "Convert at least three bullets into impact statements with numbers, speed, or scale.",
        f"Move proof of {strengths[0].lower() if strengths else 'core strengths'} into the first half of the resume.",
    ]
    rewrite_focus = [
        "Sharpen the summary with a role-specific promise, tools, and measurable outcomes.",
        "Group skills into clearer clusters so recruiters can scan relevance in seconds.",
        "Replace task-heavy bullets with decisions made, actions taken, and business results.",
    ]
    next_projects = [
        f"Build one portfolio project that demonstrates {missing_role_skills[0] if missing_role_skills else 'role-specific execution'}.",
        "Document the project with a concise problem, approach, stack, and outcome format.",
        "Add one credibility signal such as a case study, certification, or published walkthrough.",
    ]

    milestones = [
        ResumePlanMilestone(
            area="Positioning",
            priority="High",
            current_signal=f"Current resume score is {resume.score} with strongest signals in {', '.join(strengths) or 'baseline readiness'}.",
            action_items=[
                f"Align the top summary to {target_role} instead of a generic profile.",
                f"Reference {experience_level.lower()} experience with sharper role-fit language.",
                "Prioritize the most relevant tools, projects, and achievements above the fold.",
            ],
        ),
        ResumePlanMilestone(
            area="Gap closure",
            priority="High",
            current_signal=(
                f"Most visible gaps: {', '.join(gap.skill for gap in top_gaps)}."
                if top_gaps
                else "No major gap cluster detected, but evidence can be stronger."
            ),
            action_items=[
                f"Create proof for {missing_role_skills[0] if missing_role_skills else 'high-value skills'} through projects or internships.",
                "Map each missing skill to one bullet, one project, or one certification.",
                "Use concrete tooling names and outcomes wherever possible.",
            ],
        ),
        ResumePlanMilestone(
            area="Recruiter scanability",
            priority="Medium",
            current_signal=f"Detected skills include {', '.join(resume.extracted_skills[:4]) or 'limited keyword coverage'}.",
            action_items=[
                "Reduce dense paragraphs and keep bullets compact and outcome-driven.",
                "Create dedicated sections for projects, technical stack, and leadership evidence.",
                "Mirror common job-description keywords naturally across summary and project bullets.",
            ],
        ),
    ]

    return ResumePlanResponse(
        target_role=target_role,
        headline=f"Resume plan for {target_role}",
        summary=(
            f"This plan focuses on turning your existing resume into a clearer {target_role} pitch by improving "
            "positioning, evidence, and recruiter scanability."
        ),
        quick_wins=quick_wins,
        rewrite_focus=rewrite_focus,
        next_projects=next_projects,
        milestones=milestones,
        generated_at=datetime.now(timezone.utc),
    )


def interview_questions(role: str, focus_area: str) -> list[InterviewQuestion]:
    prompts = [
        ("Tell me about a recent project that best demonstrates your fit for this role.", "Impact"),
        (f"How would you handle a challenge related to {focus_area} under tight deadlines?", "Problem Solving"),
        ("Describe a time you had to communicate a complex idea to a non-technical stakeholder.", "Communication"),
    ]
    return [InterviewQuestion(id=str(index + 1), question=q, competency=c) for index, (q, c) in enumerate(prompts)]


def score_interview(role: str, focus_area: str, answers: list[str]) -> InterviewFeedbackResponse:
    total_words = sum(len(answer.split()) for answer in answers)
    concise_answers = sum(1 for answer in answers if len(answer.split()) >= 25)
    score = max(52, min(95, 55 + concise_answers * 8 + min(total_words // 20, 16)))
    tone = "Professional and clear" if total_words >= 90 else "Needs stronger structure"
    confidence = "Confident" if concise_answers >= 2 else "Moderate"
    accuracy = f"Responses are aligned with {role} expectations and the {focus_area} focus."
    return InterviewFeedbackResponse(
        session_id=str(uuid4()),
        overall_score=score,
        tone=tone,
        confidence=confidence,
        accuracy=accuracy,
        highlights=[
            "Examples show practical thinking and decision-making.",
            "Communication is direct and generally role-relevant.",
        ],
        improvement_areas=[
            "Add more quantified outcomes to strengthen credibility.",
            "Use a tighter STAR structure for behavioral answers.",
            f"Deepen domain-specific examples related to {focus_area}.",
        ],
        next_steps=[
            "Practice one-minute outcome summaries.",
            "Record a mock interview to review pacing and filler words.",
            f"Prepare two strong stories tied to {role} success metrics.",
        ],
    )


def build_career_plan(current_skills: list[str], target_role: str, timeline_months: int) -> CareerPlanResponse:
    target_skills = ROLE_SKILLS.get(target_role.lower(), ROLE_SKILLS["data scientist"])
    transferable = current_skills[:4] or ["Problem Solving", "Communication", "Self-learning"]
    priority_skills = [skill.title() for skill in target_skills if skill.title() not in transferable][:5]
    roadmap = [
        RoadmapMilestone(
            phase="Phase 1",
            objective="Foundation building",
            actions=[
                f"Cover the basics of {priority_skills[0] if priority_skills else 'core concepts'}.",
                "Allocate five focused study sessions per week.",
                "Create one small project to validate learning.",
            ],
            outcome="Baseline confidence and visible progress.",
        ),
        RoadmapMilestone(
            phase="Phase 2",
            objective="Portfolio and credibility",
            actions=[
                "Build two role-relevant projects with measurable outcomes.",
                "Update resume and LinkedIn with quantified impact statements.",
                "Practice mock interviews around domain case studies.",
            ],
            outcome="Strong evidence for transition readiness.",
        ),
        RoadmapMilestone(
            phase="Phase 3",
            objective="Market readiness",
            actions=[
                "Apply selectively to aligned roles.",
                "Network with practitioners and request informational calls.",
                "Track interview performance and refine weak areas.",
            ],
            outcome="Interview pipeline and targeted improvement loop.",
        ),
    ]
    return CareerPlanResponse(
        target_role=target_role,
        timeline_months=timeline_months,
        transferable_strengths=[skill.title() for skill in transferable],
        priority_skills=priority_skills,
        certifications=[
            f"{target_role.title()} Foundations Certificate",
            "Cloud Practitioner Certificate",
            "Portfolio Project Capstone",
        ],
        roadmap=roadmap,
    )
