
from app.services.entrepreneur import get_profile
from app.services.retriever import retrieve_opportunities
from app.services.execution_localization import (
    localize_execution_plan
)

def generate_execution_plan(profile_id: str):

    profile = get_profile(profile_id)

    if profile is None:
        return None

    stage = profile["business_stage"]
    business = profile["business_idea"]
    budget = profile["budget"]

    roadmaps = {

        "Idea": [
            ("Identify target customers",
             "Define who would buy your product.",
             "Identify one customer segment"),

            ("Validate demand",
             "Interview potential customers.",
             "Collect feedback from 10 people"),

            ("Estimate business costs",
             "Calculate production and operating costs.",
             "Complete a financial simulation"),

            ("Review compliance",
             "Check applicable business requirements.",
             "Identify relevant official portals"),

            ("Plan a prototype",
             "Design a small and affordable product test.",
             "Prepare one prototype plan"),

            ("Validate pricing",
             "Ask customers what they would pay.",
             "Record customer pricing feedback"),

            ("Review business viability",
             "Compare feedback, costs and margins.",
             "Make an evidence-based launch decision")
        ],

        "Starting": [
            ("Review startup budget",
             "List essential startup expenses.",
             "Prepare an expense checklist"),

            ("Review compliance",
             "Check applicable registrations.",
             "Prepare a compliance checklist"),

            ("Compare suppliers",
             "Compare quality, cost and reliability.",
             "Evaluate three suppliers"),

            ("Prepare product offering",
             "Define initial products or services.",
             "Create a product catalogue"),

            ("Test customer acquisition",
             "Identify affordable marketing channels.",
             "Test one marketing channel"),

            ("Review pricing",
             "Calculate contribution and break-even.",
             "Complete a business stress test"),

            ("Review launch readiness",
             "Evaluate costs, demand and compliance.",
             "Create a launch readiness report")
        ],

        "Existing": [
            ("Review sales performance",
             "Examine recent sales records.",
             "Calculate average monthly sales"),

            ("Analyse operating costs",
             "Identify recurring expenses.",
             "Create a cost breakdown"),

            ("Collect customer feedback",
             "Identify common customer concerns.",
             "Collect feedback from 10 customers"),

            ("Review profitability",
             "Use the financial simulation engine.",
             "Calculate projected profit margin"),

            ("Improve operations",
             "Review inefficient processes.",
             "Identify three improvements"),

            ("Review customer retention",
             "Examine repeat customer purchases.",
             "Identify retention opportunities"),

            ("Prepare improvement plan",
             "Prioritize improvements using evidence.",
             "Create a weekly action plan")
        ],

        "Growing": [
            ("Assess growth readiness",
             "Review operational capacity.",
             "Identify expansion constraints"),

            ("Review financial performance",
             "Examine margins and cash availability.",
             "Prepare a financial summary"),

            ("Test new market demand",
             "Research potential customer segments.",
             "Identify one expansion opportunity"),

            ("Assess operational risks",
             "Simulate changes in customer demand.",
             "Complete a business stress test"),

            ("Explore business resources",
             "Review official support programmes.",
             "Shortlist applicable resources"),

            ("Plan operational capacity",
             "Identify staffing and supplier needs.",
             "Prepare a capacity plan"),

            ("Evaluate expansion decision",
             "Review demand and financial evidence.",
             "Prepare an expansion readiness report")
        ]
    }

    selected_roadmap = roadmaps.get(
        stage,
        roadmaps["Idea"]
    )

    tasks = []

    for index, task in enumerate(
        selected_roadmap,
        start=1
    ):

        tasks.append({
            "task_id": f"TASK{index:03d}",
            "day": index,
            "title": task[0],
            "description": task[1],
            "success_metric": task[2],
            "status": "Pending"
        })

    resources = retrieve_opportunities(
        f"{business} registration compliance",
        top_k=3
    )

    relevant_resources = [
        {
            "name": resource["name"],
            "category": resource["category"],
            "source": resource["source"]
        }
        for resource in resources
    ]

    plan = {
        "profile_id": profile_id,
        "business_idea": business,
        "business_stage": stage,
        "available_budget": budget,
        "main_challenge": profile["main_challenge"],
        "plan_duration_days": 7,
        "total_tasks": len(tasks),
        "tasks": tasks,
        "relevant_resources": relevant_resources,
        "plan_type": "Rule-based execution roadmap",
        "disclaimer": (
            "This is a suggested planning roadmap. "
            "Actual costs, demand and regulatory "
            "requirements must be verified."
        )
    }
    if profile["language"] == "Kannada":
        localize_execution_plan(plan)

    return plan
