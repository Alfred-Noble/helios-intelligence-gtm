import re


def has(text, words):
    return re.search(rf"\b({words})\b", text) is not None


class LLMService:

    @staticmethod
    def score_lead(lead):
        headline = (lead.headline or "").lower()
        industry = (lead.industry or "").lower()
        score = 0
        reasons = []

        if "insurance" in industry:
            score += 30
            reasons.append("Target industry: Insurance")

        off_target = has(headline, "risk|security|ciso|citso|assurance|privacy|learning")

        if not off_target:
            if has(headline, "renewal|retention|servicing|customer|operating|operations"):
                score += 40
                reasons.append("Owns renewals, service or operations")
            elif has(headline, "distribution|sales|bancassurance|business development|marketing|gtm"):
                score += 30
                reasons.append("Owns revenue or distribution")
            elif has(headline, "technology|technical|information|digital|analytics|product|cto|cido"):
                score += 25
                reasons.append("Technology or digital buyer")
            elif has(headline, "ceo|managing director"):
                score += 20
                reasons.append("Overall business owner")

        if "chief manager" in headline:
            score += 10
            reasons.append("Mid-level")
        elif has(headline, "chief|ceo|cto|president|svp|vp|director|head|founder"):
            score += 25
            reasons.append("Senior decision maker")
        elif has(headline, "manager|lead"):
            score += 10
            reasons.append("Mid-level")

        if off_target:
            score = min(score, 30)
            reasons.append("Function is unlikely to own this")

        score = min(score, 100)

        if score >= 70:
            tier = "High Potential"
        elif score >= 40:
            tier = "Medium Potential"
        else:
            tier = "Low Potential"

        return score, reasons, tier
