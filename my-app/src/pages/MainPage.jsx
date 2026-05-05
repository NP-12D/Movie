import { useState } from "react";
import Header from "../componenets/Header";
import Container from "../componenets/Container";
export default function MainPage() {
  const [active, setActive] = useState("row");

  return (
    <>
      <Header onclick={setActive} />
      <Container active={active} />
    </>
  );
}
