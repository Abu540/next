import Link from "next/link";

const Header = () => {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <Link href={"admin"}>
        <h1>Add</h1>
      </Link>
      <Link href={"edit-todo"}>
        <h1>List</h1>
      </Link>
    </div>
  );
};

export default Header;
