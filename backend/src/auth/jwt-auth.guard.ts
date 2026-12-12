// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
