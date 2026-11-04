const Hello = () => {
  return <h2> Welcome to React </h2>;
};
const Book = () => {
  return<>
    <h1>Lets React</h1>
    <h2>price: 699</h2>
    <h3>rating: 4.5</h3>
  </>
};
function You(prop) {
  return (
    <div>
      <h1>{prop.name} </h1>
      <h2>{prop.email}</h2>
    </div>
  );
}
function Friend(prop){
  return(
    <div>
      <h1>{prop.name}</h1>
      <h2>{prop.email}
      <h3>{prop.age}</h3>
      </h2>
    </div>
  )
}
export default function App() {
  const myself ={
    name: "Adarsh Singh",
    email: "adarshsinghgaur2007@gmail.com"
  };
  const f1 = 
    { name: "John Doe", email: "johndoe@gmail.com", age: 25 };

  const f2 =
    { name: "Jane Smith", email: "janesmith@gmail.com", age: 30 };

  const f3 =
    { name: "Alice Johnson", email: "alicejohnson@gmail.com", age: 35 };

  const Friends = [
    ["Adarsh Singh", "adarsh@gmail.com", 19],
    ["Aman Yadav", "aman@gmail.com", 20],
    ["Rahul Sharma", "rahul@gmail.com", 21],
    ["Priya Verma", "priya@gmail.com", 19],
    ["Rohit Kumar", "rohit@gmail.com", 22],
    ["Anjali Singh", "anjali@gmail.com", 20],
    ["Vikas Gupta", "vikas@gmail.com", 21],
    ["Neha Mishra", "neha@gmail.com", 19],
    ["Karan Patel", "karan@gmail.com", 23],
    ["Sakshi Verma", "sakshi@gmail.com", 20],
  ];
  return (
    <>
      <h1 className="text-3xl">My Self</h1>
      <You {...myself} />
      <h2 className="text-2xl font-bold">My Friends are:</h2>
      <Friend {...f1} />
      <Friend {...f2} />
      <Friend {...f3} />
      <Friend {...Friends[0]} />
      {Friends.map((item) => (
        <Friend key={item[0]} {...item} />
      ))}
    </>
  ); 
}
