
from app.schemas.finance import FinancialRequest


def calculate_finances(data: FinancialRequest):

    revenue = data.selling_price * data.monthly_sales

    variable_expenses = (
        data.variable_cost * data.monthly_sales
    )

    total_expenses = (
        variable_expenses + data.fixed_expenses
    )

    profit = revenue - total_expenses

    contribution = (
        data.selling_price - data.variable_cost
    )

    if contribution > 0:
        break_even_units = (
            data.fixed_expenses + contribution - 1
        ) // contribution
    else:
        break_even_units = None

    if revenue > 0:
        profit_margin = round(
            (profit / revenue) * 100, 2
        )
    else:
        profit_margin = None

    if contribution <= 0:
        status = "Pricing needs revision"
    elif profit < 0:
        status = "Projected loss"
    elif profit == 0:
        status = "Break-even"
    else:
        status = "Projected profit"

    return {
        "monthly_revenue": revenue,
        "variable_expenses": variable_expenses,
        "fixed_expenses": data.fixed_expenses,
        "total_expenses": total_expenses,
        "monthly_profit": profit,
        "contribution_per_unit": contribution,
        "profit_margin_percent": profit_margin,
        "break_even_units": break_even_units,
        "business_status": status
    }

