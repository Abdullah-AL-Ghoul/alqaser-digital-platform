import type { CreateRegistrationRequestDto } from '@alqaser/contracts';

type IsOptional<T, K extends keyof T> = undefined extends T[K] ? true : false;
type AssertFalse<T extends false> = T;

// This compile-time assertion fails if email is optional or absent from the DTO.
type ApplicantEmailMustBeRequired = AssertFalse<
  IsOptional<CreateRegistrationRequestDto, 'email'>
>;

export type RegistrationContractEmailCheck = ApplicantEmailMustBeRequired;
