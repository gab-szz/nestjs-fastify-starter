import { applyDecorators, Type } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';

/**
 * Agrupa os decorators do Swagger para um endpoint de criação (POST).
 * @param summary - O resumo da operação para o Swagger.
 * @param responseType - O DTO ou Entidade que representa a resposta de sucesso.
 */
export const ApiCreate = (summary: string, responseType: Type<any>) => {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiResponse({
      status: 201,
      description: 'Recurso criado com sucesso.',
      type: responseType,
    }),
    ApiResponse({ status: 400, description: 'Dados inválidos fornecidos.' }),
    ApiResponse({
      status: 409,
      description: 'O recurso com os dados informados já existe.',
    }),
  );
};

/**
 * Agrupa os decorators do Swagger para um endpoint de listagem (GET).
 * @param summary - O resumo da operação para o Swagger.
 * @param responseType - O DTO ou Entidade que representa um item da lista.
 */
export const ApiListAll = (summary: string, responseType: Type<any>) => {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiResponse({
      status: 200,
      description: 'Lista de recursos retornada com sucesso.',
      type: [responseType], // Note o uso de array
    }),
  );
};

/**
 * Agrupa os decorators do Swagger para um endpoint de busca por ID (GET /:id).
 * @param summary - O resumo da operação para o Swagger.
 * @param responseType - O DTO ou Entidade que representa a resposta de sucesso.
 */
export const ApiGetById = (summary: string, responseType: Type<any>) => {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiParam({
      name: 'id',
      description: 'ID numérico do recurso',
      type: Number,
    }),
    ApiQuery({
      name: 'relations',
      description: 'Carregar relações aninhadas (ex: pessoa, perfil)',
      type: Boolean,
      required: false,
    }),
    ApiResponse({
      status: 200,
      description: 'Recurso encontrado.',
      type: responseType,
    }),
    ApiResponse({ status: 404, description: 'Recurso não encontrado.' }),
  );
};

/**
 * Agrupa os decorators do Swagger para um endpoint de atualização (PUT /:id).
 * @param summary - O resumo da operação para o Swagger.
 * @param responseType - (Opcional) O DTO ou Entidade que representa a resposta de sucesso.
 */
export const ApiUpdate = (summary: string, responseType?: Type<any>) => {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiParam({
      name: 'id',
      description: 'ID numérico do recurso a ser atualizado',
    }),
    ApiResponse({
      status: 200,
      description: 'Recurso atualizado com sucesso.',
      // Adiciona o tipo de resposta se ele for fornecido.
      type: responseType,
    }),
    ApiResponse({ status: 404, description: 'Recurso não encontrado.' }),
  );
};

/**
 * Agrupa os decorators do Swagger para um endpoint de atualização parcial (PATCH /:id).
 * @param summary - O resumo da operação para o Swagger.
 * @param responseType - (Opcional) O DTO ou Entidade que representa a resposta de sucesso.
 */
export const ApiPatch = (summary: string, responseType?: Type<any>) => {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiParam({
      name: 'id',
      description: 'ID numérico do recurso a ser atualizado parcialmente',
    }),
    ApiResponse({
      status: 200,
      description: 'Recurso atualizado com sucesso.',
      // Adiciona o tipo de resposta se ele for fornecido.
      type: responseType,
    }),
    ApiResponse({ status: 404, description: 'Recurso não encontrado.' }),
  );
};

/**
 * Agrupa os decorators do Swagger para um endpoint de remoção (DELETE /:id).
 * @param summary - O resumo da operação para o Swagger.
 */
export const ApiDelete = (summary: string) => {
  return applyDecorators(
    ApiOperation({ summary }),
    ApiParam({
      name: 'id',
      description: 'ID numérico do recurso a ser removido',
    }),
    ApiResponse({ status: 200, description: 'Recurso removido com sucesso.' }),
    ApiResponse({ status: 404, description: 'Recurso não encontrado.' }),
  );
};
