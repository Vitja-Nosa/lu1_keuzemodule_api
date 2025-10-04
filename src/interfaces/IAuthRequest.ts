export interface IAuthRequest extends Request {
    student?: { id: string; email?: string };
}