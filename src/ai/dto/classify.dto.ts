import { IsString, MaxLength, MinLength } from 'class-validator';
export class ClassifyDto { @IsString() @MinLength(5) @MaxLength(5000) text!: string; }
