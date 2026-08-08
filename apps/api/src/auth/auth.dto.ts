import { IsInt, IsString, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @MinLength(3)
  @MaxLength(24)
  @Matches(/^[a-zA-Z0-9_]+$/)
  username!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(40)
  displayName!: string;

  @IsString()
  @MinLength(6)
  @MaxLength(72)
  password!: string;

  @IsInt()
  @Min(1950)
  @Max(new Date().getFullYear() - 12)
  birthYear!: number;
}

export class LoginDto {
  @IsString()
  username!: string;

  @IsString()
  password!: string;
}
