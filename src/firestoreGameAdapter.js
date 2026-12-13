export class FirestoreGameAdapter {
  constructor(snapshot) {
    this.snapshot = snapshot
  }

  getGames() {
    return this.snapshot.docs.map((document) => ({
      ...document.data(),
      id: document.id
    }))
  }
}