import LiveMatch from "@/app/Components/LiveMatch";


export default async function Page({ params }) {
  const { source = "unknown-source", id = "unknown-id" } = await params;



  return (
   <LiveMatch source={source} id={id}/>
  );
}