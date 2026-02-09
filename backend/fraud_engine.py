def calculate_risk(amount):
    if amount >= 50000:
        return 90, "High Value Transaction"
    elif amount >= 20000:
        return 60, "Medium Risk Transaction"
    else:
        return 20, "Low Risk Transaction"

        