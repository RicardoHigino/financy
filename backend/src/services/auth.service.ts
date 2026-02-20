import { prismaClient } from '../../prisma/prisma';
import { LoginInput, RegisterInput } from '../dtos/input/auth.input';
import { UserModel } from '../models/user.model';
import { comparePassword, hashPassword } from '../utils/hash';
import { signJwt } from '../utils/jwt';

export class AuthService {
  async login(data: LoginInput) {
    const user = await prismaClient.user.findUnique({
      where: { email: data.email },
    });
    if (!user) throw new Error('Usuário não encontrado');
    const isPasswordValid = await comparePassword(data.password, user.password);
    if (!isPasswordValid) throw new Error('Senha inválida');
    return this.generateTokens(user);
  }

  async register(data: RegisterInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: { email: data.email },
    });
    if (existingUser) throw new Error('E-mail já cadastrado');
    const hashedPassword = await hashPassword(data.password);
    const user = await prismaClient.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
      },
    });
    return this.generateTokens(user);
  }

  private generateTokens(user: UserModel) {
    const token = signJwt({ id: user.id, email: user.email }, '1d');
    const refreshToken = signJwt({ id: user.id, email: user.email }, '1d');
    return { token, refreshToken, user };
  }
}
