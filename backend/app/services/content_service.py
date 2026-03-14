from app.models.schemas import LearningRecommendation


def default_recommendations(goal: str) -> list[LearningRecommendation]:
    goal_lower = goal.lower()
    if "data" in goal_lower:
        return [
            LearningRecommendation(
                title="SQL for Business Analysis",
                provider="VidyaMitra Academy",
                duration="4 weeks",
                reason="Builds the query fluency expected in analytics and data-focused hiring loops.",
                level="Beginner",
            ),
            LearningRecommendation(
                title="Stakeholder Storytelling with Power BI",
                provider="CareerEdge Institute",
                duration="3 weeks",
                reason="Strengthens your ability to present data clearly and connect analysis to business decisions.",
                level="Intermediate",
            ),
        ]
    return [
        LearningRecommendation(
            title="API Design Fundamentals",
            provider="VidyaMitra Academy",
            duration="4 weeks",
            reason="Improves product and engineering credibility through clearer system and integration thinking.",
            level="Intermediate",
        ),
        LearningRecommendation(
            title="Cloud Deployment Basics",
            provider="Open Academy",
            duration="5 weeks",
            reason="Builds modern delivery skills that appear frequently across technical job requirements.",
            level="Beginner",
        ),
    ]
