export class GameObserver {
  constructor() {
    this.observers = new Set()
  }

  subscribe(observer) {
    this.observers.add(observer)

    return () => {
      this.observers.delete(observer)
    }
  }

  notify(games) {
    for (const observer of this.observers) {
      observer(games)
    }
  }
}