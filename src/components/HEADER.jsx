function Header() {
  return (
    <header>
      <h1>Product Catalog</h1>

      <nav>
        <a href="/">Home</a>{" "}
        <a href="/products">Products</a>{" "}
        <a href="/about">About</a>
      </nav>

      <button>Cart</button>
    </header>
  );
}

export default Header;