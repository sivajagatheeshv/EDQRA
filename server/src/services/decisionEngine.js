
const careerRequirements = {
  'AI Engineer': {
    skills: {
      Programming: 0.35,
      Mathematics: 0.30,
      'Analytical Thinking': 0.20,
      'Problem Solving': 0.15,
    },
  },

  'Data Scientist': {
    skills: {
      Mathematics: 0.35,
      'Analytical Thinking': 0.30,
      Programming: 0.20,
      'Problem Solving': 0.15,
    },
  },

  'Software Developer': {
    skills: {
      Programming: 0.35,
      'Problem Solving': 0.30,
      'Analytical Thinking': 0.20,
      Mathematics: 0.15,
    },
  },

  'Business Analyst': {
    skills: {
      'Analytical Thinking': 0.35,
      'Problem Solving': 0.30,
      Mathematics: 0.20,
      Programming: 0.15,
    },
  },

  'Cybersecurity Analyst': {
    skills: {
      Programming: 0.30,
      'Problem Solving': 0.30,
      'Analytical Thinking': 0.25,
      Mathematics: 0.15,
    },
  },

  'Web Developer': {
    skills: {
      Programming: 0.40,
      'Problem Solving': 0.30,
      'Analytical Thinking': 0.20,
      Mathematics: 0.10,
    },
  },

  'Researcher': {
    skills: {
      Mathematics: 0.30,
      'Analytical Thinking': 0.30,
      Programming: 0.20,
      'Problem Solving': 0.20,
    },
  },

  'Other': {
    skills: {
      Programming: 0.25,
      Mathematics: 0.25,
      'Analytical Thinking': 0.25,
      'Problem Solving': 0.25,
    },
  },
}

const DecisionEngine = {
  calculateReadiness(educationProfile, careerProfile, latestAssessment) {
    if (!educationProfile || !careerProfile) {
      return {
        success: false,
        message: 'Complete your education and career profiles first.',
      }
    }

    if (!latestAssessment) {
      return {
        success: false,
        message: 'Complete a readiness assessment to calculate your career readiness.',
      }
    }

    let resultData = latestAssessment.result_data

    if (typeof resultData === 'string') {
      try {
        resultData = JSON.parse(resultData)
      } catch {
        return {
          success: false,
          message: 'Assessment result data is invalid.',
        }
      }
    }

    const categoryScores = resultData?.categoryScores

    if (!categoryScores) {
      return {
        success: false,
        message: 'Assessment category scores are unavailable.',
      }
    }

    const careerName = careerProfile.career_interest
    const career = careerRequirements[careerName]

    if (!career) {
      return {
        success: false,
        message: `Readiness requirements for ${careerName || 'this career'} are not configured.`,
      }
    }

    let readinessScore = 0

    const skillBreakdown = []
    const strengths = []
    const improvements = []

    for (const [category, weight] of Object.entries(career.skills)) {
      const categoryResult = categoryScores[category]

      if (
        !categoryResult ||
        typeof categoryResult.correct !== 'number' ||
        typeof categoryResult.total !== 'number' ||
        categoryResult.total <= 0 ||
        categoryResult.correct < 0 ||
        categoryResult.correct > categoryResult.total
      ) {
        return {
          success: false,
          message: `Assessment data for ${category} is incomplete or invalid.`,
        }
      }

      const score = Math.round(
        (categoryResult.correct / categoryResult.total) * 100
      )

      readinessScore += score * weight

      skillBreakdown.push({
        category,
        score,
        weight: Math.round(weight * 100),
      })

      if (score >= 70) {
        strengths.push(category)
      } else {
        improvements.push({
          category,
          currentScore: score,
          targetScore: 70,
          gap: 70 - score,
        })
      }
    }

    readinessScore = Math.round(readinessScore)

    const readinessLevel =
      readinessScore >= 80
        ? 'High Readiness'
        : readinessScore >= 60
          ? 'Moderate Readiness'
          : readinessScore >= 40
            ? 'Developing Readiness'
            : 'Early Foundation'

    const roadmap = improvements
      .sort((a, b) => b.gap - a.gap)
      .map((item, index) => ({
        priority: index + 1,
        skill: item.category,
        currentScore: item.currentScore,
        targetScore: item.targetScore,
        action: `Focus on improving your ${item.category} fundamentals through structured learning and practice.`,
      }))

    return {
      success: true,
      career: careerName,
      readinessScore,
      readinessLevel,
      assessmentScore: latestAssessment.score,
      skillBreakdown,
      strengths,
      improvements,
      roadmap,
      explanation: `Your readiness score is calculated using configured career-specific skill weights based on your latest assessment. These weights are indicative, not validated industry benchmarks.`,
    }
  },
}

module.exports = DecisionEngine
