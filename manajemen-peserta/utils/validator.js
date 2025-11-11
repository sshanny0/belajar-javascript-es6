export class Validator{
    constructor(minScore = 60, maxScore = 100){
        this.minScore = minScore;
        this.maxScore = maxScore;
    }

    isValidScore = (score) => {
        return score >= this.minScore && score <= this.maxScore;
    }

    getValidationDetail = (score) => {
        return {
            score,
            isValid: this.isValidScore(score),
            minScore: this.minScore,
            maxScore: this.maxScore,
            message: this.isValidScore(score) ? 'Anda Lulus' : `Score anda kurang dari ${this.minScore}-$(this.maxScore)`

        }
    }
}