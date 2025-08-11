import { FaBuilding, FaTrash, FaUserGraduate } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { deleteQualification } from "../../../../Redux/AuthorFormStoreSlice";

const Education = ({ qualification }) => {
    const dispatch = useDispatch()
    const { degree, institution, year, description, id } = qualification;

    return (
        <div className="bg-white text-teal-500 p-6 rounded-xl relative shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out mb-6">
            <span onClick={() => dispatch(deleteQualification(id))} className="bg-red-600 h-10 w-10 absolute text-white flex items-center justify-center rounded-full cursor-pointer top-0 right-0"><FaTrash /></span>
            <span className="text-2xl font-semibold text-center gap-4 mb-2 flex">
                <FaUserGraduate />
                <h2 className="capitalize">{degree}</h2>

            </span>
            <div className="flex items-center justify-start gap-4 mb-2">
                <h3 className="text-sm font-medium text-teal-400 ">{institution}</h3>
                <p className="text-teal-300 text-sm ">{year}</p>
            </div>
            {description && <p className="text-base text-teal-500">{description}</p>}
        </div>
    );
};
export default Education