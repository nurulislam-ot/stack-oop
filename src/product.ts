class Product {
  private discount: number = 0

  constructor(
    public id: number,
    public title: string,
    public description: string,
    protected _price: number,
    protected _stock: number
  ) {}

  get price(): number {
    return this._price
  }
  set price(newPrice: number) {
    if (newPrice >= 0) {
      this._price = newPrice
    }
  }
  get stock(): number {
    return this._stock
  }
  set stock(newStock: number) {
    if (newStock >= 0) {
      this._stock = newStock
    }
  }
  addStock(amount: number): void {
    if (amount > 0) {
      this._stock += amount
    }
  }
  removeStock(amount: number): void {
    if (amount > 0 && this._stock >= amount) {
      this._stock -= amount
    } else {
      console.error("Insufficient stock to remove")
    }
  }

  getDetails(): string {
    return `${this.title} | ${this.description} | Stock: ${
      this.stock
    } | Price: $${this.price.toFixed(2)} | Discount: ${
      this.discount
    }% | Price after discount: $${(
      this._price *
      (1 - this.discount / 100)
    ).toFixed(2)}`
  }

  applyDiscount(discount: number): void {
    if (discount > 0 && discount <= 100) {
      this.discount = discount
      this._price -= (this._price * discount) / 100
    } else {
      console.error("Invalid discount percentage")
    }
  }
}

class Book extends Product {}

class Ebook extends Product {
  private totalDownloads: number = 0

  constructor(
    public id: number,
    public title: string,
    public description: string,
    protected _price: number,
    private _downloadLink: string
  ) {
    super(id, title, description, _price, 0)
  }

  override getDetails(): string {
    return `${this.title} | Download Link: ${this._downloadLink} | Total Downloads: ${this.totalDownloads}`
  }
}

class Magazine extends Product {
  constructor(
    public id: number,
    public title: string,
    public description: string,
    protected _price: number,
    private _publisher: string
  ) {
    super(id, title, description, _price, 0)
  }

  override applyDiscount(discount: number): void {
    super.applyDiscount(discount + 2)
  }

  override getDetails(): string {
    return `${this.title} | Publisher: ${this._publisher} | Stock: ${
      this.stock
    } | Price: $${this.price.toFixed(2)}`
  }
}

const book1 = new Book(
  1,
  "The Great Gatsby",
  "A classic novel by F. Scott Fitzgerald",
  10.99,
  10
)

const ebook1 = new Ebook(
  2,
  "The Promise of the Future",
  "A dystopian novel by George Orwell",
  5.99,
  "https://example.com/download/the-promise-of-the-future"
)

const magazine1 = new Magazine(
  3,
  "Tech Today",
  "A monthly magazine about the latest in technology",
  4.99,
  "Tech Publishers Inc."
)

magazine1.applyDiscount(10)

const inventory: Product[] = [book1, ebook1, magazine1]

inventory.forEach((product) => {
  console.log(product.getDetails())
})
