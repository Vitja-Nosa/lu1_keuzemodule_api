import Elective from '../models/elective';
import IElective from '../interfaces/IElective';
import ElectiveFilter from '../interfaces/IElectiveFilter';

export class ElectiveService {
    static async getAllElectives(ids?: string[]): Promise<IElective[]> {
        if (ids && ids.length > 0) {
            return await Elective.find({ _id: { $in: ids } }).lean();
        } else {
            return [];
        }
    }

    static async paginate(page: number, limit: number, filters: ElectiveFilter = {}): Promise<{
        electives: IElective[];
        totalDocuments: number;
        totalPages: number;
    }> {
        const skip = (page - 1) * limit;


        const electives = await Elective.find(filters).skip(skip).limit(limit);
        const totalDocuments = await Elective.find(filters).countDocuments()
        const totalPages = Math.ceil(totalDocuments / limit);
        return { electives, totalDocuments, totalPages };
    }

    static async getElectiveById(id: string): Promise<IElective | null> {
        return await Elective.findById(id);
    }
}