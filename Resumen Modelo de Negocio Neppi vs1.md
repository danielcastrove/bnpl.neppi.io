#Resumen del Modelo de Negocio (Neppi):

Neppi es una startup FinTech que ofrece una solución de "Compra Ahora, Paga Después" (BNPL) diseñada específicamente para transacciones entre empresas (B2B).

##Producto Principal: 
	En lugar de créditos por cada compra, ofrecemos líneas de crédito rotativas a las empresas compradoras.

## Mecanismo Clave: 
	El proceso es 100% automatizado. Un comprador solicita su línea de crédito subiendo documentos (RIF, últimas 3 declaraciones de IVA, etc.). Nuestra plataforma se conecta a una API de scoring externa que analiza la información y determina un límite de crédito de forma instantánea.

## Gamificación: 
	Basado en el límite aprobado, al comprador se le asigna un Nivel (ej. Bronce, Plata, Oro), que define sus condiciones de pago (ej. un porcentaje de pago inicial menor a mayor nivel). Esto incentiva el buen comportamiento de pago.
## Propuesta de Valor para el Vendedor (Comercio): 
	Vender más y sin riesgo. Recibe el pago de su venta de forma inmediata mientras Neppi asume el 100% del riesgo y la gestión de la cobranza.
## Propuesta de Valor para el Comprador (Cliente): 
	Flexibilidad y acceso a capital de trabajo. Obtiene una línea de crédito rápida y sin burocracia para gestionar sus compras y su flujo de caja.

## Modelo de Negocio y Gamificación de la Línea de compra:
- Líneas de Crédito rotativa en las compras por Niveles: Los compradores se clasifican en niveles. La lógica de negocio se implementará en esta estructura:

	- Nivel 1 (Bronce): Límite $300, Inicial 50%.
	- Nivel 2 (Plata): Límite $750, Inicial 40%.
	- Nivel 3 (Oro): Límite $1,500, Inicial 30%.
	- Nivel 4 (Platino): Límite $3,000, Inicial 20%.

- Esquema de Pago Fijo: Cada compra se estructura en 4 pagos: una cuota inicial (cuyo % depende del nivel del comprador) y 3 cuotas quincenales por el monto restante, el financiamiento total es de 45 días.

## Modelo de Ingresos:

	Se le cobrará al comercio un porcentaje de comisión por cada venta realizada en la plataforma, los porcentajes van a ser dependiendo del rubro del Vendedor y podrá oscilar entre el 3% al 10%.

---
# Contexto de Neppi:

- Nombre de la startup: Neppi

- Modelo de negocio: Plataforma FinTech (SaaS) de Buy Now, Pay Later B2B que ofrece líneas de crédito rotativas a empresas.

- Visión: Ser la herramienta de financiamiento predilecta para las PYMEs, permitiéndoles aumentar sus ventas al ofrecer crédito instantáneo a sus clientes empresariales sin asumir el riesgo de impago.

- Función del producto: Asignar líneas de crédito rotativas de forma automatizada. Un comprador carga sus documentos, nuestra plataforma se conecta a un motor de scoring externo para análisis instantáneo, y se le asigna un nivel de crédito y un límite. Los comercios afiliados (vendedores) venden a crédito a estos compradores, reciben su pago de inmediato, y Neppi gestiona la cobranza.

- Problema de mercado: Las PYMEs vendedoras necesitan ofrecer crédito para competir, pero esto les genera alto riesgo y carga administrativa. Las PYMEs compradoras necesitan acceso a crédito flexible y rápido para crecer, pero los métodos tradicionales son lentos y burocráticos.

- Oportunidad de mercado: Actuar como intermediario tecnológico que resuelve el problema de ambas partes: liquidez inmediata para el vendedor y financiamiento instantáneo para el comprador.

- Usuarios principales (Personas):

Ana (Dueña de Comercio/MERCHANT_ADMIN): Quiere aumentar sus ventas y ticket promedio sin riesgo.

Carlos (Gerente de Compras/CUSTOMER_USER): Quiere gestionar el capital de su empresa eficientemente y obtener crédito rápido y predecible.

Roberto (Supervisor de Riesgos/NEPPI_ADMIN): Supervisa el motor de scoring automático, gestiona casos excepcionales y refina los parámetros de riesgo.

- Sitio web del proyecttoo Neppi para extraer información: https://neppi.io

## Resumen completo de la Startup Neppi
Es una plataforma FinTech (SaaS) diseñada para revolucionar el crédito comercial en el mercado B2B. La visión es convertirse en la herramienta de financiamiento predilecta para las PYMEs, permitiéndoles aumentar sus ventas al ofrecer líneas de crédito instantáneas y flexibles a sus clientes empresariales, sin asumir el riesgo de crédito ni la carga operativa de la cobranza.

El núcleo del producto es un sistema que asigna líneas de crédito rotativas a empresas compradoras de manera automatizada, utilizando un motor de scoring externo y un sistema de gamificación por niveles que recompensa el buen comportamiento de pago.

Neppi es una plataforma FinTech que ofrece líneas de crédito rotativas a empresas. El proceso es altamente automatizado: las empresas solicitantes (compradores) cargan sus documentos fiscales y legales, nuestra plataforma se conecta a un motor de scoring externo para un análisis instantáneo, y se asigna un nivel de crédito y un límite de forma automática.

Los comercios afiliados a la red Neppi pueden vender a crédito a estos compradores evaluados, recibiendo un pago de una inicial de forma inmediata y luego 3 cuotas cada 15 días y dejando la gestión de cobranza a Neppi.

## Problema y Oportunidad de Mercado

###El Problema
Las pequeñas y medianas empresas enfrentan una encrucijada crítica en el comercio B2B:

- Para el Vendedor (Comercio): Ofrecer crédito es necesario para competir y vender más, pero implica un alto riesgo de impago, impacta negativamente su flujo de caja y genera una carga administrativa enorme en la gestión de cobranza.

- Para el Comprador (Cliente): El acceso a líneas de crédito tradicionales para la compra de insumos es lento, burocrático y, a menudo, inaccesible, lo que limita su capacidad de crecimiento y gestión de inventario.

Las empresas compradoras necesitan flexibilidad para adquirir insumos sin descapitalizarse, mientras que las vendedoras necesitan vender sin asumir riesgos de crédito y cobranza. Los procesos de crédito tradicionales son manuales, lentos y rígidos.

### La Oportunidad
Existe una clara oportunidad para una solución tecnológica que actúe como un intermediario de confianza, resolviendo los problemas de ambas partes:

- Provee liquidez inmediata al vendedor ya que el comprador realiza el pago de una inicial y luego 3 cuotas cada 15 días.

- Otorga financiamiento instantáneo y flexible al comprador.

- Automatiza y centraliza todo el proceso de análisis de riesgo y cobranza, haciéndolo eficiente y escalable.

La oportunidad es crear un ecosistema de crédito B2B donde la asignación de líneas de crédito es instantánea y basada en datos, gracias a un motor de scoring. Esto permite a los compradores obtener una línea de crédito rotativa y flexible, y a los vendedores obtener liquidez inmediata. El modelo de niveles de crédito fomenta el buen comportamiento de pago y aumenta el valor de vida del cliente.

## Visión del Producto
Neppi busca convertirse en la plataforma líder de líneas de crédito B2B, potenciando el crecimiento de las PYMEs al ofrecerles una herramienta para vender más, respaldada por un sistema de financiamiento automatizado, gamificado y seguro para sus clientes empresariales.


---
# Preguntas Venecapital
https://neppi.io/bnplb2b/

## Describe el modelo de negocio de tu Startup
Neppi es una startup FinTech que ofrece una solución de "Compra Ahora, Paga Después" (BNPL) diseñada específicamente para transacciones entre empresas (B2B). Ofrece una plataforma FinTech que otorga líneas de compras de crédito al consumo rotativas e instantáneas a PYMES en Venezuela, permitiendo a los comercios vender más a crédito sin asumir riesgos y a los compradores gestionar su capital de trabajo de forma flexible. Las empresas solicitantes (compradores) cargan sus documentos fiscales, financieros y legales, nuestra plataforma se conecta a un motor de scoring propio para un análisis instantáneo, y luego se asigna un nivel de crédito y un límite de forma automática. Los comercios afiliados a la red Neppi pueden vender a crédito a estos compradores evaluados, recibiendo un pago de una inicial de forma inmediata y luego 3 cuotas cada 15 días y dejando la gestión de cobranza a Neppi. Neppi gana un porcentaje de comisión al vendedor por cada venta realizada en la plataforma.

## ¿Cuál es el problema que busca resolver la Startup?
Las PYMES vendedoras en Venezuela necesitan ofrecer crédito para competir y aumentar sus ventas, pero esto destruye su flujo de caja y las expone a un alto riesgo de impago y a una carga administrativa insostenible. Por otro lado, las PYMES compradoras carecen de acceso a financiamiento rápido y flexible para adquirir insumos sin descapitalizarse, lo que frena su crecimiento al depender de procesos de crédito tradicionales lentos, burocráticos e inaccesibles.
