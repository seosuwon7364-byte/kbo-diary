export const standardWinRate = {
  calculate(wins, losses, draws) {
    const total = wins + losses

    return total > 0
      ? Math.round((wins / total) * 100)
      : null
  }
}

export const overallWinRate = {
  calculate(wins, losses, draws) {
    const total = wins + losses + draws

    return total > 0
      ? Math.round((wins / total) * 100)
      : null
  }
}