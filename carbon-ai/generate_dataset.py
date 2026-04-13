import pandas as pd
import random

# Only categories used in your app
categories = {
    "electricity": (0.0018, 0.0025),   # electricity carbon factor
    "broadband": (0.0008, 0.0012),     # broadband carbon factor
    "gas": (0.0014, 0.0019)            # gas carbon factor
}

data = []

for i in range(10000):   # generate 10000 rows

    category = random.choice(list(categories.keys()))

    # transaction amount
    amount = round(random.uniform(20, 600), 2)

    # pick carbon factor
    factor_range = categories[category]
    carbon_factor = random.uniform(factor_range[0], factor_range[1])

    # calculate carbon emission
    carbon = round(amount * carbon_factor, 4)

    data.append({
        "category": category,
        "amount": amount,
        "carbon": carbon
    })

df = pd.DataFrame(data)

df.to_csv("dataset.csv", index=False)

print("✅ Dataset generated with", len(df), "rows")