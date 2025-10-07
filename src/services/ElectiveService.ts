import Elective from '../models/elective';
import IElective from '../interfaces/IElective';
import ElectiveFilter from '../interfaces/ElectiveFilter';

export class ElectiveService {
    static async getAllElectives(): Promise<IElective[]> {
        const electives = await Elective.find({});
        return await Elective.find();
    }

    static async paginate(page: number, limit: number, filters: ElectiveFilter = {}): Promise<{
        electives: IElective[];
        totalDocuments: number;
        totalPages: number;
    }> {
        const skip = (page - 1) * limit;
        const totalDocuments = await Elective.countDocuments();
        const totalPages = Math.ceil(totalDocuments / limit);
        const electives = await Elective.find(filters).skip(skip).limit(limit);
        return { electives, totalDocuments, totalPages };
    }

    static async getElectiveById(id: string): Promise<IElective | null> {
        return await Elective.findById(id);
    }

    static async updateElective(id: string, updateData: Partial<IElective>): Promise<IElective | null> {
        return await Elective.findByIdAndUpdate(id, updateData, { new: true });
    }

}