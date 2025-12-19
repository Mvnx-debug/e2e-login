export class UserService {
    async validateUser(email: string, password: string) {
        if (email === 'marcos@test.com' && password === '123456'){
            return { id: '1', email};
        }

        return null;
    }
}