
from app.schemas.finance import FinancialRequest
from app.services.finance import calculate_finances
from app.services.digital_twin import simulate_scenarios


def assess_business(data: FinancialRequest):

    finances = calculate_finances(data)
    simulation = simulate_scenarios(data)

    risks = []

    # Risk 1: Incorrect pricing
    if finances["contribution_per_unit"] <= 0:

        risks.append({
            "risk": "Unprofitable pricing",
            "severity": "High",
            "reason": (
                "Selling price does not exceed "
                "the variable cost per unit."
            )
        })

    # Risk 2: Expected monthly loss
    if finances["monthly_profit"] < 0:

        risks.append({
            "risk": "Projected financial loss",
            "severity": "High",
            "reason": (
                "Expected monthly revenue does "
                "not cover total expenses."
            )
        })

    # Risk 3: Demand sensitivity
    low_profit = simulation["scenarios"][
        "low_demand"
    ]["financial_results"]["monthly_profit"]

    if low_profit < 0:

        risks.append({
            "risk": "Demand sensitivity",
            "severity": "Moderate",
            "reason": (
                "A 30 percent reduction in sales "
                "would result in a monthly loss "
                f"of Rs. {abs(low_profit)}."
            )
        })

    # Risk 4: No profit cushion
    if finances["monthly_profit"] == 0:

        risks.append({
            "risk": "No profit cushion",
            "severity": "Moderate",
            "reason": (
                "The business has no projected "
                "profit to absorb unexpected costs."
            )
        })

    # Risk 5: Zero expected sales
    if data.monthly_sales == 0:

        risks.append({
            "risk": "No expected sales",
            "severity": "Moderate",
            "reason": (
                "The current plan assumes no "
                "monthly customer purchases."
            )
        })

    # Overall financial risk classification
    if any(r["severity"] == "High" for r in risks):

        risk_level = "High"

    elif risks:

        risk_level = "Moderate"

    else:

        risk_level = "No flagged financial risk"

    return {
        "financial_summary": finances,
        "scenario_analysis": simulation,
        "identified_risks": risks,
        "total_risks": len(risks),
        "risk_level": risk_level,
        "disclaimer": (
            "This assessment uses entered financial "
            "assumptions and does not predict "
            "actual business success."
        )
    }
