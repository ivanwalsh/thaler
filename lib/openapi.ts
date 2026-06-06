// Server-side only — do not add 'use client'
import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

export interface OpenAPISpec {
  info: { title: string; version: string; description?: string };
  servers?: { url: string; description?: string }[];
  tags?: { name: string; description?: string }[];
  paths: Record<string, Record<string, OpenAPIOperation>>;
  components?: {
    schemas?: Record<string, unknown>;
    securitySchemes?: Record<string, unknown>;
  };
}

export interface OpenAPIParameter {
  name: string;
  in: 'path' | 'query' | 'header' | 'cookie';
  required?: boolean;
  description?: string;
  schema?: {
    type?: string;
    enum?: string[];
    default?: unknown;
    minimum?: number;
    maximum?: number;
    items?: { type?: string; enum?: string[] };
    example?: unknown;
  };
}

export interface OpenAPIOperation {
  operationId: string;
  summary: string;
  description?: string;
  tags?: string[];
  'x-plan'?: string;
  parameters?: OpenAPIParameter[];
  responses?: Record<string, {
    description: string;
    content?: Record<string, { schema?: unknown }>;
  }>;
}

let _spec: OpenAPISpec | null = null;

export function getOpenAPISpec(): OpenAPISpec {
  if (_spec) return _spec;
  const filePath = path.join(process.cwd(), 'openapi.yaml');
  const raw = fs.readFileSync(filePath, 'utf-8');
  _spec = yaml.load(raw) as OpenAPISpec;
  return _spec;
}

export function getOperationByOperationId(
  operationId: string
): { operation: OpenAPIOperation; method: string; path: string } | null {
  const spec = getOpenAPISpec();
  for (const [pathKey, pathItem] of Object.entries(spec.paths)) {
    for (const [method, operation] of Object.entries(pathItem)) {
      if ((operation as OpenAPIOperation).operationId === operationId) {
        return { operation: operation as OpenAPIOperation, method: method.toUpperCase(), path: pathKey };
      }
    }
  }
  return null;
}
