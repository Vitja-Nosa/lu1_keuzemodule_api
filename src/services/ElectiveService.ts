import Elective from '../models/elective';
import IElective from '../interfaces/IElective';

export class ElectiveService {
    static async getAllElectives(): Promise<IElective[]> {
        const electives = await Elective.find({});
        console.log(electives);
        return await Elective.find();
    }

    static async getElectiveById(id: string): Promise<IElective | null> {
        return await Elective.findById(id);
    }

    static async updateElective(id: string, updateData: Partial<IElective>): Promise<IElective | null> {
        return await Elective.findByIdAndUpdate(id, updateData, { new: true });
    }

}