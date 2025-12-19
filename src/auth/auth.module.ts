import { Module } from '@nestjs/common'; 
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserService } from '../users/user.service';

@Module({
    imports: [
        JwtModule.register({
            secret: 'secret-key',
            signOptions: { expiresIn: '1h' },

        }),
    ],
    controllers: [AuthController],
    providers: [AuthService, UserService]
    
})
export class AuthModule {}
