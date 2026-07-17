function DisplayItems() {
  // all data
  return (
    <>
      <div className="card-area">
        {foodData.map((item) => (
          <>
            <div className="item-card">
              <img src={item.image} alt="" />
              <div className="text-area">
                <h2>{item.name}</h2>
                <p>{item.description}</p>
                <h3>Rating: {item.rating}</h3>
                <p>Price: Rs.{item.price}</p>
                <button>Add to Cart</button>
              </div>
            </div>
          </>
        ))}
      </div>
    </>
  );
}
export default DisplayItems;
