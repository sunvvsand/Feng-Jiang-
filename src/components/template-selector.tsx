'use client';

import { InvoiceTemplateType, INVOICE_TEMPLATES, TEMPLATE_COLORS } from '@/lib/templates';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

interface TemplateSelectorProps {
  selectedTemplate: InvoiceTemplateType;
  onTemplateChange: (template: InvoiceTemplateType) => void;
}

export default function TemplateSelector({ selectedTemplate, onTemplateChange }: TemplateSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">选择发票模板</h3>
        <p className="text-sm text-muted-foreground">选择适合您业务的发票打印模板</p>
      </div>

      <RadioGroup value={selectedTemplate} onValueChange={(value) => onTemplateChange(value as InvoiceTemplateType)}>
        <div className="grid gap-4">
          {Object.values(INVOICE_TEMPLATES).map((template) => {
            const colors = TEMPLATE_COLORS[template.type];
            const isSelected = selectedTemplate === template.type;

            return (
              <Card
                key={template.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  isSelected ? 'ring-2 ring-offset-2 ring-primary' : ''
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value={template.type} id={template.id} />
                      <div className="flex-1">
                        <CardTitle className="text-base">{template.name}</CardTitle>
                        <CardDescription className="mt-1">{template.description}</CardDescription>
                      </div>
                    </div>
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: colors.primary }}
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {template.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  {/* 模板预览缩略图 */}
                  <div
                    className="mt-4 h-20 rounded border-2"
                    style={{
                      backgroundColor: colors.background,
                      borderColor: isSelected ? colors.primary : colors.border,
                    }}
                  >
                    <div className="flex items-center justify-center h-full">
                      <div
                        className="text-xs font-medium px-3 py-1 rounded"
                        style={{ backgroundColor: colors.primary, color: 'white' }}
                      >
                        发票示例
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </RadioGroup>
    </div>
  );
}
