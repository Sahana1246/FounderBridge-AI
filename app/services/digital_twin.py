
from app.schemas.finance import FinancialRequest
from app.services.finance import calculate_finances

def simulate_scenarios(data: FinancialRequest):

    scenarios = {
        "low_demand": 70,
        "expected_demand": 100,
        "high_demand": 130
    }

    results = {}

    for scenario_name, percentage in scenarios.items():

        adjusted_sales = (
            data.monthly_sales * percentage
        ) // 100

        scenario_data = FinancialRequest(
            selling_price=data.selling_price,
            variable_cost=data.variable_cost,
            monthly_sales=adjusted_sales,
            fixed_expenses=data.fixed_expenses
        )

        financial_result = calculate_finances(
            scenario_data
        )

        results[scenario_name] = {
            "monthly_sales": adjusted_sales,
            "financial_results": financial_result
        }

    low_demand_profit = results[
        "low_demand"
    ]["financial_results"]["monthly_profit"]

    expected_profit = results[
        "expected_demand"
    ]["financial_results"]["monthly_profit"]

    if expected_profit < 0:
        risk_level = "High"

    elif low_demand_profit < 0:
        risk_level = "Moderate"

    else:
        risk_level = "Low"

    return {
        "scenarios": results,
        "demand_risk_level": risk_level,
        "assumption": (
            "Demand varies by 30 percent while "
            "price and costs remain constant."
        )
    }