import { useEffect, useState } from "react"
import { auth, db } from "../firebase"
import { collection, query, Timestamp } from "firebase/firestore";
import { where } from "firebase/firestore";
import { getDocs } from "firebase/firestore";

interface Complaint {
  id: string,
  userId: string,
  title: string,
  description: string,
  department: string,
  phone: number,
  time: Timestamp
}


export default function Track() {
  const [fetchedArray, setFetchedArray] = useState<Complaint[]>([]);


  useEffect(() => {
    const getDocsFromDB = async () => {
      if (!auth.currentUser) return;
      const complaintRef = collection(db, "complaints");
      const q = query(complaintRef, where("userId", "==", auth.currentUser.uid));
      try {
        const querySnapshot = await getDocs(q);
        // console.log(querySnapshot.docs);
        const complaints = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Complaint[];
        setFetchedArray(complaints);
        // console.log(complaints)
      }
      catch (err) {
        console.log(err)
      }
    }
    getDocsFromDB();
  }, [])


  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Track Complaint</h2>
      <input placeholder="Enter Tracking ID" className="border p-2 rounded w-full max-w-sm" />

      <div className="w-full flex mt-5 flex-wrap">


        {
          fetchedArray.map(complaint => (

            <div className="flex flex-col items-center h-60 w-90 rounded-md bg-blue-500 m-2 p-1">
              <h2 className="text-2xl">{complaint.title}</h2>
              <p className="m-2 h-full w-full overflow-y-auto">{complaint.description}</p>
              <button className="text-white outline-1 rounded-md pl-2 pr-2 pt-1 pb-1 cursor-pointer hover:bg-blue-600 transition duration-300">View</button>
            </div>

          ))

        }



        {/* <div className="flex flex-col items-center w-90 rounded-md bg-blue-500 m-2">
        <h2 className="text-2xl">Title</h2>
        <p className="m-2">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Itaque numquam odio quis nisi sapiente? Pariatur placeat quam iusto temporibus iste fugiat omnis? Quam nesciunt dolorem dolores odit, illo quibusdam laudantium?</p>
        <button className="text-white outline-1 rounded-md pl-2 pr-2 pt-1 pb-1 cursor-pointer hover:bg-blue-600 transition duration-300">View</button>
       </div> */}




      </div>

    </div>
  )
}
