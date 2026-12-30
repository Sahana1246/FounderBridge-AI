
from app.services.llm import generate_response
import time

start = time.time()

system_prompt = """
You are FounderBridge AI.
Give short, practical business advice.
"""

user_prompt = """
Suggest three low-cost ways to find
customers for a homemade chocolate business.
"""

print("Connecting to FounderBridge AI...")

answer = generate_response(
    system_prompt,
    user_prompt
)

end = time.time()

print("\nResponse received successfully.")

print(f"Response time: {end - start:.2f} seconds")