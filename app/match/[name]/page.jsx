
import Matches from "@/app/Components/Matches";


export default async function Page({ params }) {
  const {  name = "unknown-id" } = await params;



  return (
   <Matches name={name}/>
  );
}