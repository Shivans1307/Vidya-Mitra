"""YouTube Learning Resources Service"""

from datetime import datetime, timezone
from typing import Optional

from app.models.schemas import VideoResource


# Curated YouTube channels and playlists for professional development
YOUTUBE_CHANNELS = {
    "data scientist": {
        "channels": [
            {
                "name": "StatQuest with Josh Starmer",
                "url": "https://www.youtube.com/@statquest",
                "description": "Statistics and machine learning explained",
                "videos": [
                    "StatQuest: Decision Trees",
                    "StatQuest: Random Forests",
                    "StatQuest: Regression",
                ]
            },
            {
                "name": "3Blue1Brown",
                "url": "https://www.youtube.com/@3blue1brown",
                "description": "Mathematics and ML fundamentals",
                "videos": [
                    "Neural Networks - The Beauty of Backpropagation",
                    "Essence of Linear Algebra",
                    "Essence of Calculus",
                ]
            },
            {
                "name": "DataTalks.Club",
                "url": "https://www.youtube.com/@DataTalks",
                "description": "Data science career and technical content",
                "videos": [
                    "How to become a Data Scientist",
                    "SQL for Data Analysis",
                    "Python for Data Science",
                ]
            }
        ],
        "learning_paths": [
            {
                "title": "Python for Data Science",
                "provider": "Google",
                "duration": "40 hours",
                "url": "https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU"
            },
            {
                "title": "Machine Learning A-Z",
                "provider": "YouTube",
                "duration": "44 hours",
                "url": "https://www.youtube.com/playlist?list=PLKnIA16_RwqZotKu7MjrKDhXqZR5Yj-VD"
            },
            {
                "title": "SQL for Data Analysis",
                "provider": "Google",
                "duration": "20 hours",
                "url": "https://www.youtube.com/playlist?list=PLUaB-1hjrAPh7GkIromKSbyvtPumpVcgo"
            }
        ]
    },
    "software engineer": {
        "channels": [
            {
                "name": "Traversy Media",
                "url": "https://www.youtube.com/@TraversyMedia",
                "description": "Web development tutorials",
                "videos": [
                    "JavaScript Fundamentals",
                    "React Tutorial",
                    "Node.js & Express",
                ]
            },
            {
                "name": "The Net Ninja",
                "url": "https://www.youtube.com/@NetNinja",
                "description": "Web development and programming",
                "videos": [
                    "JavaScript Tutorial",
                    "React Tutorial",
                    "Vue.js Tutorial",
                ]
            },
            {
                "name": "Tech With Tim",
                "url": "https://www.youtube.com/@TechWithTim",
                "description": "Python and software engineering",
                "videos": [
                    "Python OOP",
                    "System Design",
                    "Competitive Programming",
                ]
            }
        ],
        "learning_paths": [
            {
                "title": "The Complete JavaScript Course",
                "provider": "YouTube",
                "duration": "69 hours",
                "url": "https://www.youtube.com/playlist?list=PL4cUxeGkcC9haFPT-JL2NAqDmeGSDvrZD"
            },
            {
                "title": "React Tutorial",
                "provider": "The Net Ninja",
                "duration": "22 hours",
                "url": "https://www.youtube.com/playlist?list=PL4cUxeGkcC9gZD-Tsudkm8bLKaIWXn9Hy"
            },
            {
                "title": "System Design Interview",
                "provider": "Tech Dummies",
                "duration": "15 hours",
                "url": "https://www.youtube.com/playlist?list=PLkQkbGZuJKYvFTVH-bSPJ-4cBaDO5TmgR"
            }
        ]
    },
    "product manager": {
        "channels": [
            {
                "name": "Reforge",
                "url": "https://www.youtube.com/@ReforgeOnline",
                "description": "Product management education",
                "videos": [
                    "Product Strategy Fundamentals",
                    "Product Metrics",
                    "User Research",
                ]
            },
            {
                "name": "Product School",
                "url": "https://www.youtube.com/@ProductSchool",
                "description": "PM careers and skills",
                "videos": [
                    "Becoming a Product Manager",
                    "Product Roadmaps",
                    "User Stories",
                ]
            },
            {
                "name": "Maven Analytics",
                "url": "https://www.youtube.com/@MavenAnalytics",
                "description": "Analytics and metrics",
                "videos": [
                    "Data Analysis Fundamentals",
                    "Business Intelligence",
                    "Dashboard Design",
                ]
            }
        ],
        "learning_paths": [
            {
                "title": "Product Management Masterclass",
                "provider": "Product School",
                "duration": "18 hours",
                "url": "https://www.youtube.com/playlist?list=PLb5dmuJxYPpHAMaAKEWqLZOxgNy9_uH4"
            },
            {
                "title": "Business Analytics",
                "provider": "Maven",
                "duration": "25 hours",
                "url": "https://www.youtube.com/playlist?list=PL6_D9USN5SWQvBQfVRrCf0yPKUpGPFcSi"
            },
            {
                "title": "Product Strategy 101",
                "provider": "Reforge",
                "duration": "12 hours",
                "url": "https://www.youtube.com/playlist?list=PLCLIqKuMI_p2I0cPiEWN1F_Y7jfZQ6MjL"
            }
        ]
    },
    "business analyst": {
        "channels": [
            {
                "name": "Mode Analytics",
                "url": "https://www.youtube.com/@ModeAnalytics",
                "description": "SQL and data analysis",
                "videos": [
                    "SQL Tutorial",
                    "Data Analysis Techniques",
                    "Business Intelligence",
                ]
            },
            {
                "name": "Maven Analytics",
                "url": "https://www.youtube.com/@MavenAnalytics",
                "description": "Analytics and BI tools",
                "videos": [
                    "Excel for Business Analysis",
                    "Power BI Dashboard Design",
                    "Data Visualization",
                ]
            },
            {
                "name": "DataCamp",
                "url": "https://www.youtube.com/@DataCamp",
                "description": "Data skills training",
                "videos": [
                    "Python for Business Analysis",
                    "Statistical Analysis",
                    "Data Storytelling",
                ]
            }
        ],
        "learning_paths": [
            {
                "title": "Complete SQL Tutorial",
                "provider": "Mode Analytics",
                "duration": "30 hours",
                "url": "https://www.youtube.com/playlist?list=PL1LRNUQ33-H6XiZunrU6Oj32z1LSB9ILg"
            },
            {
                "title": "Excel for Data Analysis",
                "provider": "Maven",
                "duration": "20 hours",
                "url": "https://www.youtube.com/playlist?list=PL6_D9USN5SWQvBQfVRrCf0yPKUpGPFcSi"
            },
            {
                "title": "Power BI Training",
                "provider": "DataCamp",
                "duration": "25 hours",
                "url": "https://www.youtube.com/playlist?list=PLN4xwK2MJoF6J_VTlIagFpgJz7Qs4bGKb"
            }
        ]
    }
}

# General professional development
GENERAL_RESOURCES = {
    "learning_paths": [
        {
            "title": "Communication Skills",
            "provider": "TED-Ed",
            "duration": "8 hours",
            "url": "https://www.youtube.com/playlist?list=PLJicmE8FvCwEoCQKCc1Z3YHLrk1yjVQ9L"
        },
        {
            "title": "Leadership Skills",
            "provider": "Simon Sinek",
            "duration": "6 hours",
            "url": "https://www.youtube.com/playlist?list=PLs_4Ql3f_FfWlr6SHC7aw0q5FZqaVJ-Tr"
        },
        {
            "title": "Problem Solving",
            "provider": "Crash Course",
            "duration": "10 hours",
            "url": "https://www.youtube.com/playlist?list=PL8dPuuaLjXtNjUJp7w4zV5dpcWmxQrFth"
        },
        {
            "title": "Time Management & Productivity",
            "provider": "Ali Abdaal",
            "duration": "5 hours",
            "url": "https://www.youtube.com/playlist?list=PLMJgLmXLlXSBvLf8PwKMO5hUIgKVGwVLy"
        }
    ]
}


def get_learning_resources(career_goal: str) -> dict:
    """Get curated YouTube learning resources for a specific career goal"""
    career_lower = career_goal.lower()
    
    # Find matching career path
    resources = YOUTUBE_CHANNELS.get(
        career_lower, 
        YOUTUBE_CHANNELS.get("data scientist")  # Default fallback
    )
    
    return {
        "career_goal": career_goal,
        "channels": resources.get("channels", []),
        "learning_paths": resources.get("learning_paths", []),
        "general_resources": GENERAL_RESOURCES.get("learning_paths", []),
        "updated_at": datetime.now(timezone.utc)
    }


def search_video_resource(query: str, category: str = "general") -> dict:
    """Build YouTube search URL for a query"""
    # Remove spaces and special characters for URL
    search_query = query.replace(" ", "+")
    
    return {
        "query": query,
        "youtube_search_url": f"https://www.youtube.com/results?search_query={search_query}",
        "description": f"Search YouTube for '{query}'",
        "suggested_filters": ["Tutorial", "Course", "Guide", "Tips & Tricks"]
    }


def get_video_tutorials(skill: str) -> list:
    """Get tutorial videos for a specific skill"""
    tutorials = {
        "python": [
            {"title": "Python for Beginners", "channel": "Tech With Tim", "duration": "4:23:00"},
            {"title": "Complete Python Course", "channel": "Traversy Media", "duration": "5:00:00"},
            {"title": "Python OOP", "channel": "Corey Schafer", "duration": "1:30:00"},
        ],
        "javascript": [
            {"title": "JavaScript Essentials", "channel": "The Net Ninja", "duration": "3:00:00"},
            {"title": "Modern JavaScript", "channel": "Traversy Media", "duration": "4:00:00"},
            {"title": "JavaScript Advanced", "channel": "Corey Schafer", "duration": "2:00:00"},
        ],
        "react": [
            {"title": "React Fundamentals", "channel": "The Net Ninja", "duration": "6:00:00"},
            {"title": "Complete React Course", "channel": "Traversy Media", "duration": "8:00:00"},
            {"title": "React Advanced", "channel": "Maximilian Schwarzmüller", "duration": "5:00:00"},
        ],
        "sql": [
            {"title": "SQL Basics", "channel": "Mode Analytics", "duration": "2:00:00"},
            {"title": "Advanced SQL", "channel": "DataCamp", "duration": "3:00:00"},
            {"title": "SQL for Analytics", "channel": "Maven Analytics", "duration": "4:00:00"},
        ],
        "machine learning": [
            {"title": "ML Fundamentals", "channel": "StatQuest", "duration": "15:00:00"},
            {"title": "Practical ML", "channel": "Fast.ai", "duration": "20:00:00"},
            {"title": "Deep Learning", "channel": "3Blue1Brown", "duration": "10:00:00"},
        ]
    }
    
    skill_lower = skill.lower()
    return tutorials.get(skill_lower, [])
