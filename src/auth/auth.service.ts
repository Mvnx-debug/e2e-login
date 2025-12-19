import { JwtService } from '@nestjs/jwt';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../users/user.service';

@Injectable()
export class AuthService {
    constructor (
        private userService: UserService,
        private jwtService: JwtService,
    ) {}

    async login (email: string, password: string){
        const user = await this.userService.validateUser(email, password);

        if (!user) {
            throw new UnauthorizedException();

        }

        return {
            access_token: this.jwtService.sign({ 
                sub: user.id,
                email: user.email,
            })

        }

    }
}