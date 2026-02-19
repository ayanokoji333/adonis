import random

def analyze_frame(clavicular_ratio: float, biacromial_width: float):
    # Simulated 2026 AI logic
    # Optimal clavicular ratio is often considered around 0.90 - 0.95 in some aesthetics circles
    base_score = 70
    
    # Deviation from "ideal"
    deviation = abs(0.92 - clavicular_ratio)
    score = base_score + (1.0 - deviation) * 20
    
    # Width bonus
    if biacromial_width > 45:
        score += 5
    
    status = "ASCENDING" if score > 80 else "OPTIMIZING"
    
    return {
        "score": int(min(score, 100)),
        "status": status,
        "recommendation": "Increase lateral delt volume by 15% and focus on posture decompression."
    }
